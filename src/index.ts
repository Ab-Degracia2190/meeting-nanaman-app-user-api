import 'dotenv/config'
import express from 'express';
import routes from './functions';
import { connectDB } from '@organizasyon/meeting-nanaman-app-backend';
import cors from 'cors';
import serverless from 'serverless-http';

if (process.env.NODE_ENV === 'lambda') {
  console.log('Running in Lambda mode');
}

const app = express();
const port = Number(process.env.APP_PORT);

const corsOptions: cors.CorsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps, curl, or Flutter web)
    if (!origin) return callback(null, true);

    // Allow localhost on any port (for Flutter web development)
    if (origin.match(/^http:\/\/localhost:\d+$/) ||
        origin.match(/^http:\/\/127\.0\.0\.1:\d+$/) ||
        origin.startsWith('http://192.168.1.') ||
        origin.startsWith('http://chrome-extension://') ||
        origin.includes('flutter')) {
      return callback(null, true);
    }

    // Allow all origins in development
    if (process.env.NODE_ENV !== 'production') {
      return callback(null, true);
    }

    console.log('CORS blocked origin:', origin);
    callback(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: true,
  preflightContinue: false,
  optionsSuccessStatus: 200
};

// Log incoming requests for debugging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - Origin: ${req.headers.origin}`);
  next();
});

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path} - Origin: ${req.headers.origin}`);
  next();
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Apple App Site Association for passkeys
app.get('/.well-known/apple-app-site-association', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.json({
    webcredentials: {
      apps: ['H74F7Z6423.com.aldrindegracia.meetingnanaman']
    }
  });
});

// Routes
app.use('/', routes);
app.use('/api', routes);

let isConnected = false;

async function connectToDatabase(): Promise<void> {
  if (isConnected) {
    console.log('Database already connected');
    return;
  }

  try {
    console.log('Connecting to database...');
    await connectDB();
    isConnected = true;
    console.log('Database connected successfully');
  } catch (err) {
    console.error('Failed to connect to database:', err);
    throw err;
  }
}

async function startServer(): Promise<void> {
  try {
    await connectToDatabase();
    app.listen(port, '0.0.0.0', () => {
      console.log(`Server is running on port ${port} (all interfaces)`)
    })
  } catch (err) {
    console.error('Failed to start server:', err)
    process.exit(1)
  }
}

if (process.env.NODE_ENV !== 'lambda') {
  startServer();
}

const serverlessHandler = serverless(app);

export const handler = async (event: any, context: any) => {
  console.log('Lambda invoked:', JSON.stringify({ method: event.httpMethod, path: event.path }));

  try {
    await connectToDatabase();
    return await serverlessHandler(event, context);
  } catch (error) {
    console.error('Lambda handler error:', error);
    throw error;
  }
};