const db = require('../config/database');

exports.getAllCustomers = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM customers ORDER BY created_at DESC');
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('获取客户列表失败:', error);
    res.status(500).json({ success: false, message: '获取客户列表失败' });
  }
};

exports.getCustomerById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.execute('SELECT * FROM customers WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: '客户不存在' });
    }
    
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('获取客户详情失败:', error);
    res.status(500).json({ success: false, message: '获取客户详情失败' });
  }
};

exports.createCustomer = async (req, res) => {
  try {
    const { name, phone, email, address, company } = req.body;
    
    if (!name || name.trim() === '') {
      return res.status(400).json({ success: false, message: '客户名称不能为空' });
    }

    const [result] = await db.execute(
      'INSERT INTO customers (name, phone, email, address, company) VALUES (?, ?, ?, ?, ?)',
      [name, phone, email, address, company]
    );

    res.status(201).json({ 
      success: true, 
      message: '客户创建成功', 
      data: { id: result.insertId, name, phone, email, address, company }
    });
  } catch (error) {
    console.error('创建客户失败:', error);
    res.status(500).json({ success: false, message: '创建客户失败' });
  }
};

exports.updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, email, address, company } = req.body;

    if (!name || name.trim() === '') {
      return res.status(400).json({ success: false, message: '客户名称不能为空' });
    }

    const [result] = await db.execute(
      'UPDATE customers SET name = ?, phone = ?, email = ?, address = ?, company = ? WHERE id = ?',
      [name, phone, email, address, company, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: '客户不存在' });
    }

    res.json({ success: true, message: '客户更新成功', data: { id, name, phone, email, address, company } });
  } catch (error) {
    console.error('更新客户失败:', error);
    res.status(500).json({ success: false, message: '更新客户失败' });
  }
};

exports.deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.execute('DELETE FROM customers WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: '客户不存在' });
    }

    res.json({ success: true, message: '客户删除成功' });
  } catch (error) {
    console.error('删除客户失败:', error);
    res.status(500).json({ success: false, message: '删除客户失败' });
  }
};
