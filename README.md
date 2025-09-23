# Work Orders

### 🚀 Setup Instructions

```bash
# 1. Clone the repository
git clone <repo_url>

# 2. Navigate to the project folder
cd work_orders

# 3. Install dependencies
npm install

# 4. Prepare the database
npx prisma generate
npx prisma migrate dev --name init
npx tsx prisma/seed.ts


```


## 🚀 Usage Instructions

```bash


# Development Mode
npm run dev

# Production Mode
# Step 1: Build the project
npm run build

# Step 2: Start the project
npm run start

```