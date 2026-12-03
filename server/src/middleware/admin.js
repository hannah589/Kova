// To secure routes for admin-only access
function admin(req, res, next){

  if(!req.user.isAdmin){
    return res.status(403).json({ message: "You don't have permission to perform this action."});
  }
  next();
}

module.exports = admin;
