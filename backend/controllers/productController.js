const db = require('../config/database');

exports.getAllProducts = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM products ORDER BY created_at DESC');
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('获取产品列表失败:', error);
    res.status(500).json({ success: false, message: '获取产品列表失败' });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.execute('SELECT * FROM products WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: '产品不存在' });
    }
    
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('获取产品详情失败:', error);
    res.status(500).json({ success: false, message: '获取产品详情失败' });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { name, code, category, price, stock, unit, description } = req.body;
    
    if (!name || name.trim() === '') {
      return res.status(400).json({ success: false, message: '产品名称不能为空' });
    }

    if (price === undefined || price === null || isNaN(price) || price < 0) {
      return res.status(400).json({ success: false, message: '价格必须是有效的非负数' });
    }

    const [result] = await db.execute(
      'INSERT INTO products (name, code, category, price, stock, unit, description) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, code, category, price, stock || 0, unit || '个', description]
    );

    res.status(201).json({ 
      success: true, 
      message: '产品创建成功', 
      data: { 
        id: result.insertId, 
        name, 
        code, 
        category, 
        price, 
        stock: stock || 0, 
        unit: unit || '个', 
        description 
      }
    });
  } catch (error) {
    console.error('创建产品失败:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ success: false, message: '产品编码已存在' });
    }
    res.status(500).json({ success: false, message: '创建产品失败' });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, code, category, price, stock, unit, description } = req.body;

    if (!name || name.trim() === '') {
      return res.status(400).json({ success: false, message: '产品名称不能为空' });
    }

    if (price === undefined || price === null || isNaN(price) || price < 0) {
      return res.status(400).json({ success: false, message: '价格必须是有效的非负数' });
    }

    const [result] = await db.execute(
      'UPDATE products SET name = ?, code = ?, category = ?, price = ?, stock = ?, unit = ?, description = ? WHERE id = ?',
      [name, code, category, price, stock, unit, description, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: '产品不存在' });
    }

    res.json({ 
      success: true, 
      message: '产品更新成功', 
      data: { id, name, code, category, price, stock, unit, description }
    });
  } catch (error) {
    console.error('更新产品失败:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ success: false, message: '产品编码已存在' });
    }
    res.status(500).json({ success: false, message: '更新产品失败' });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.execute('DELETE FROM products WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: '产品不存在' });
    }

    res.json({ success: true, message: '产品删除成功' });
  } catch (error) {
    console.error('删除产品失败:', error);
    res.status(500).json({ success: false, message: '删除产品失败' });
  }
};
