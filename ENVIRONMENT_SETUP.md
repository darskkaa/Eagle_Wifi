# Environment Setup for CloudBurst

## 🔗 **Step 1: Get Your Database Connection String**

1. **In your Supabase dashboard**, click **"Database"** (not API Keys)
2. **Look for "Connection string"** section
3. **Copy the URI format** - it should look like:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.hdwpxylmehpnqbrwkoxe.supabase.co:5432/postgres
   ```

## 🛠️ **Step 2: Set Environment Variable**

### **For Local Development (PowerShell):**
```powershell
$env:DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.hdwpxylmehpnqbrwkoxe.supabase.co:5432/postgres"
$env:NODE_ENV="development"
tsx server/index.ts
```

### **For Local Development (Command Prompt):**
```cmd
set DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.hdwpxylmehpnqbrwkoxe.supabase.co:5432/postgres
set NODE_ENV=development
tsx server/index.ts
```

### **Create .env file (Recommended):**
Create a `.env` file in your project root:
```bash
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.hdwpxylmehpnqbrwkoxe.supabase.co:5432/postgres
NODE_ENV=development
PORT=5000
```

## 🚀 **Step 3: Run the SQL Schema**

1. **Go to SQL Editor** in your Supabase dashboard
2. **Copy the contents** of `SUPABASE_SQL_BUILD.sql`
3. **Paste and run** the SQL to create your database

## 🧪 **Step 4: Test the Connection**

After setting the environment variable, restart your server:
```powershell
# Stop current server (Ctrl+C)
# Then run:
$env:DATABASE_URL="your_connection_string_here"
$env:NODE_ENV="development"
tsx server/index.ts
```

## 📊 **Step 5: Verify It's Working**

1. **Check server logs** - should show "serving on port 5000"
2. **Submit test data** through your app
3. **Check Supabase dashboard** - data should appear in the table

## 🔧 **For Netlify Deployment**

In your Netlify dashboard, add these environment variables:
- `DATABASE_URL` = your Supabase connection string
- `NODE_ENV` = production

## ⚠️ **Important Notes**

- **Never commit** your `.env` file to git
- **Use the anon key** for frontend (safe for browsers)
- **Use the service_role key** for backend (server-side only)
- **The connection string** contains your database password - keep it secure!
