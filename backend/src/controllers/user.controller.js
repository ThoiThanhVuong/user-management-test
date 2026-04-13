const service = require("../services/user.service");
const { userToCSV } = require("../utils/exportCsv");
exports.getAllUsers = async(req,res,next)=>{
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const sortBy = req.query.sortBy || 'id';
        const sortOrder = req.query.sortOrder || 'DESC';
        const result = await service.getAllUsers(page, limit, sortBy, sortOrder);
        res.json({
            data: result.rows,
            total: result.total
        });
    } catch (err) {
        next(err);
    }
}

exports.createUser = async(req,res,next)=>{
    try {
        const user = await service.createUser(req.body);
        res.status(201).json(user);
    } catch (err) {
        next(err);
    }
}

exports.deleteUser =async(req,res,next)=>{
    try {
        await service.deleteUser(req.params.id);
        res.status(204).json({ message: 'Deleted successfully' });
    } catch (err) {
        next(err);
    }
}


exports.exportUsers = async(req,res,next)=>{
    try {
        const {ids}= req.body;
        const users = await service.getExportUsers(ids);
        const csv = userToCSV(users);
        res.header("Content-Type","text/csv");
        res.attachment("users.csv");
        res.send(csv);
    } catch (err) {
        next(err);
    }
}