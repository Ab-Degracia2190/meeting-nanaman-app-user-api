# AWS Lambda Deployment Guide

This guide explains how to deploy the user-api to AWS Lambda.

## Prerequisites

- AWS account with Lambda access
- AWS CLI configured (optional, but recommended)

## Quick Deploy

### Step 1: Build the Deployment Package

Run the build script:

```bash
./build-lambda.sh
```

This creates `user-api-lambda-deployment.zip` (about 15MB).

### Step 2: Upload to Lambda

1. Go to AWS Lambda console: https://console.aws.amazon.com/lambda/
2. Select your function: `meeting-nanaman-app-user-api`
3. Go to the **Code** tab
4. Under "Code source", click **Upload from**
5. Select **.zip file**
6. Upload `user-api-lambda-deployment.zip`
7. Click **Save**

### Step 3: Configure Lambda Function

Go to **Configuration** tab:

**General Configuration:**
- Runtime: Node.js 24.x
- Handler: `dist/index.handler` ✓ (already set)
- Timeout: 30 seconds (or higher for slow database queries)
- Memory: 512MB (adjust based on usage)

**Environment Variables:**

Add all environment variables from your `.env` file:

```bash
NODE_ENV=lambda
APP_PORT=3000
APP_MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/dbname
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-refresh-token-secret
APP_MOBILE_APP_URL=*
APP_MAILER_HOST=smtp.gmail.com
APP_MAILER_PORT=587
APP_MAILER_SERVICE=gmail
APP_MAILER_USER=your-email@gmail.com
APP_MAILER_PASS=your-app-password
SEEDER_USER_EMAIL=admin@example.com
SEEDER_USER_PASSWORD=SecurePass123!
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
```

### Step 4: Enable Function URL

1. Go to **Configuration** → **Function URL**
2. Click **Create function URL**
3. Auth type: **NONE** (for public access) or **AWS_IAM** (for private)
4. CORS settings:
   - Allow origins: `*` or your domain
   - Allow methods: `GET, POST, PUT, PATCH, DELETE, OPTIONS`
   - Allow headers: `*`
5. Click **Save**

Copy the Function URL:
```
https://xxx.lambda-url.region.on.aws
```

### Step 5: Test

Test your Lambda function:

```bash
# Test health endpoint (if exists)
curl https://xxx.lambda-url.region.on.aws/

# Test API endpoint
curl https://xxx.lambda-url.region.on.aws/api/users/profile
```

## Accessing Your API

Your API is now accessible at:
```
https://xxx.lambda-url.region.on.aws/
```

All your existing routes work:
- `https://xxx.lambda-url.region.on.aws/api/auth/login`
- `https://xxx.lambda-url.region.on.aws/api/meetings`
- `https://xxx.lambda-url.region.on.aws/.well-known/apple-app-site-association`

## Environment Variables

The Lambda function requires these environment variables:

| Variable | Description | Required |
|----------|-------------|----------|
| `APP_MONGO_URI` | MongoDB connection string | ✓ Yes |
| `JWT_SECRET` | JWT signing secret | ✓ Yes |
| `JWT_REFRESH_SECRET` | JWT refresh token secret | Optional |
| `APP_MAILER_HOST` | SMTP server host | ✓ Yes |
| `APP_MAILER_PORT` | SMTP server port | ✓ Yes |
| `APP_MAILER_SERVICE` | Email service provider | ✓ Yes |
| `APP_MAILER_USER` | SMTP username | ✓ Yes |
| `APP_MAILER_PASS` | SMTP password | ✓ Yes |
| `APP_MOBILE_APP_URL` | Mobile app URL | ✓ Yes |
| `REDIS_HOST` | Redis server host | ✓ Yes |
| `REDIS_PORT` | Redis server port | ✓ Yes |
| `REDIS_PASSWORD` | Redis password | Optional |
| `SEEDER_USER_EMAIL` | Seed user email | ✓ Yes |
| `SEEDER_USER_PASSWORD` | Seed user password | ✓ Yes |
| `NODE_ENV` | Environment mode | ✓ Yes |

## Local Development

For local development, the server runs normally:

```bash
npm run dev
```

When deploying to Lambda, set `NODE_ENV=lambda` to prevent the local server from starting.

## Troubleshooting

### Function Times Out

- Increase timeout in **Configuration** → **General Configuration** → **Timeout**
- Increase memory allocation (more memory = faster execution)

### Database Connection Errors

- Verify `APP_MONGO_URI` is correct
- Check MongoDB allows connections from AWS IP ranges
- Ensure MongoDB username/password are correct

### Module Not Found Errors

- Ensure `node_modules` was properly zipped
- Rebuild the deployment package
- Check Lambda logs in **Monitor** → **Logs**

### CORS Errors

- Verify Function URL CORS settings
- Check `corsOptions` in `src/index.ts`
- Ensure preflight OPTIONS requests are allowed

## Custom Domain (Optional)

For a cleaner URL, you can add a custom domain:

1. Go to **Configuration** → **Function URL**
2. Edit Function URL settings
3. Add custom domain via AWS Certificate Manager (ACM)
4. Update DNS records

Your API will then be accessible at:
```
https://api.yourdomain.com/
```

## Monitoring

View Lambda logs:

1. Go to **Monitor** → **Logs**
2. Click **View CloudWatch logs**
3. Select the log stream

Common things to check:
- Function duration (execution time)
- Memory usage
- Error rates
- Cold starts

## Updates

To update the Lambda function:

```bash
# Rebuild
./build-lambda.sh

# Upload again via AWS Lambda console
```

## Important Notes

- Lambda has a 50MB deployment package limit (unzipped) - current package is ~15MB ✓
- Lambda has a 250MB /tmp storage limit
- Database connections should be reused (handled by `isConnected` flag)
- Environment with `NODE_ENV=lambda` doesn't start the local server
