require('dotenv').config();
const mysql = require('mysql2/promise');

async function initDatabase() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD
    });

    console.log('正在创建数据库...');
    await connection.execute(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    await connection.execute(`USE \`${process.env.DB_NAME}\``);

    console.log('正在创建客户表...');
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS customers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(20),
        email VARCHAR(255),
        address TEXT,
        company VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    console.log('正在创建产品表...');
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        code VARCHAR(50) UNIQUE,
        category VARCHAR(100),
        price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
        stock INT DEFAULT 0,
        unit VARCHAR(20) DEFAULT '个',
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    console.log('正在插入示例数据...');
    await connection.execute(`
      INSERT IGNORE INTO customers (name, phone, email, address, company) VALUES
      ('张三', '13800138001', 'zhangsan@example.com', '北京市朝阳区', '示例公司A'),
      ('李四', '13800138002', 'lisi@example.com', '上海市浦东新区', '示例公司B'),
      ('王五', '13800138003', 'wangwu@example.com', '广州市天河区', '示例公司C')
    `);

    await connection.execute(`
      INSERT IGNORE INTO products (name, code, category, price, stock, unit, description) VALUES
      ('笔记本电脑', 'PROD001', '电子产品', 5999.00, 50, '台', '高性能商务笔记本电脑'),
      ('无线鼠标', 'PROD002', '外设配件', 99.00, 200, '个', '人体工学设计无线鼠标'),
      ('机械键盘', 'PROD003', '外设配件', 399.00, 100, '个', '青轴机械键盘，手感极佳')
    `);

    await connection.end();
    console.log('数据库初始化完成！');
    console.log(`数据库名: ${process.env.DB_NAME}`);
    console.log('已创建表: customers, products');
    console.log('已插入示例数据');

  } catch (error) {
    console.error('数据库初始化失败:', error.message);
    console.log('请确保MySQL服务器已启动，并且用户名密码配置正确');
    process.exit(1);
  }
}

initDatabase();
