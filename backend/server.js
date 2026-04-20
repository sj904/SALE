require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const customerRoutes = require('./routes/customers');
const productRoutes = require('./routes/products');

app.use('/api/customers', customerRoutes);
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
  res.json({ 
    message: '销售管理系统 API',
    version: '1.0.0',
    endpoints: {
      customers: '/api/customers',
      products: '/api/products'
    }
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '服务器内部错误' });
});

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log(`API 端点: http://localhost:${PORT}/api/customers`);
  console.log(`API 端点: http://localhost:${PORT}/api/products`);
});
