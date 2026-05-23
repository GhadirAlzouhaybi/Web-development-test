Full stack assessment -web developemnt test
The structure: 
Project_test/
      -----dashboard-nextjs/
      -----api-nodejs/
All the commands run in the terminal
Run the dashboard:
cd dashboard-nextjs
npm install
npm run dev
*Dashboard runs on : http://localhost:3000

Run the API:
Without PM2
cd api-nodejs
npm install
node index.js (or npm start or npm run dev , all are working)
*API runs on : http://localhost:3001
with PM2:
cd api-nodejs
npm install -g pm2
pm2 start ecosystem.config.js

To restart only API process:
pm2 restart productApi

To check logs:
pm2 logs productApi

MongoDB database :
- MongoDB is installed and running locally
- The API uses MongoDB with Mongoose
- API runs on port 3001
- Dashboard runs on port 3000
- JWT token is required for protected routes

Testing the endpoints:
I use the postman to test the endpoints (backend),for each endpoint need token to success.
GET all products:
url-  http://localhost:3001/api/products
result: {
    "message": "get all products are successfully",
    "prod": [
        {
            "_id": "6a1049fda308e54daf24f3c7",
            "name": "Laptop",
            "price": 999,
            "status": "published",
            "updatedAt": "2026-05-23T10:08:56.759Z"
        },
        {
            "_id": "6a104a95a308e54daf24f3cc",
            "name": "TV",
            "price": 1100,
            "status": "archived"
        },
        {
            "_id": "6a104ab6a308e54daf24f3cd",
            "name": "phone",
            "price": 500,
            "status": "published"
        },
        {
            "_id": "6a109c45c97b524599c84de0",
            "name": "smart phone",
            "price": 300,
            "status": "published",
            "updatedAt": "2026-05-23T09:31:36.414Z"
        },
        {
            "_id": "6a11784575f2e6e853703963",
            "name": "samsung",
            "status": "draft",
            "price": 444,
            "createdAt": "2026-05-23T09:49:57.981Z",
            "updatedAt": "2026-05-23T09:49:57.981Z",
            "__v": 0
        },
        {
            "_id": "6a11784975f2e6e853703965",
            "name": "samsung",
            "status": "draft",
            "price": 444,
            "createdAt": "2026-05-23T09:50:01.363Z",
            "updatedAt": "2026-05-23T09:50:01.363Z",
            "__v": 0
        }
    ]
}

GET products by id : 
url-  http://localhost:3001/api/products/6a1049fda308e54daf24f3c7
result:{
    "message": "successfully",
    "prodId": {
        "_id": "6a1049fda308e54daf24f3c7",
        "name": "Laptop",
        "price": 999,
        "status": "published",
        "updatedAt": "2026-05-23T10:08:56.759Z"
    }
}

GET health:
url-  http://localhost:3001/health
result:{
    "message": "success"
}

POST a new product
url-  http://localhost:3001/api/products
body to add the new product:{
     "name":"iphone",
     "status":"draft",
     "price":303
    }

 resutlt:{
    "message": "product is created successfully",
    "product": {
        "name": "iphone",
        "status": "draft",
        "price": 303
    }
}  

PUT the product with a new status:
url-  http://localhost:3001/api/products/6a1049fda308e54daf24f3c7/status
body(the new status of the product id):{
   "status": "draft"
   }

 result:
 {
    "message": "product is updated !",
    "updateProd": {
        "_id": "6a1049fda308e54daf24f3c7",
        "name": "Laptop",
        "price": 999,
        "status": "published",
        "updatedAt": "2026-05-23T10:08:56.759Z"
    }
}

Assumptions:
*JWT token is generated manually and stored in environment
variables.
*MongoDB is running locally on port 27017.
*Products have 3 statuses : draft,published,archived.

Security Notes:
*JWT token verified on every request via middleware.
*Tokens never logged or exposed to client.
*Input validated with Zod before reaching controller.
*Stack traces never returned to client.
*API token stored in environment variables, never hardcoded.

Improvements:
*Added Next.js API proxy routes to hide backend URL and token from browser.
*Added Zod validation on frontend to validate API responses before rendering.
