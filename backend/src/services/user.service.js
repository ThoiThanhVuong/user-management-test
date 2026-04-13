const model = require("../models/user.model");


exports.getAllUsers = (page, limit, sortBy, sortOrder)=>model.getAllUsers(page, limit, sortBy, sortOrder);
exports.createUser = (data)=>model.createUser(data);
exports.deleteUser = (id)=>model.deleteUser(id);
exports.getExportUsers = (ids)=>model.getExportUsers(ids);