const userModel = require("../models/User");

exports.getUser = async (req, res) => {
    try {
        const user = await userModel.find();
        res.json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server Error" });
    }
};

exports.postUser = async (req, res) => {
  
    const { title,amount  } = req.body;
    try {
        const newUser = new userModel({ title, amount})
        await newUser.save()
        res.status(200).json(newUser)
    } catch (error) {
        console.error(error)
        res.status(600).json({ error: "this server is error" })

    }

}
exports.deleteUser = async (req, res) => {
  const id = req.params.id;

  const deleted = await userModel.findByIdAndDelete(id);

  if (!deleted) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(204).json({ message: "Person deleted" });
}; 

exports.updateUser=async(req,res)=>{
            const id=req.params.id;
            const {title,amount}=req.body;
            try {
                const updateUser=await userModel.findByIdAndUpdate(id,{title,amount},{new:true});
                if(!updateUser){
                    return res.status(404).json({message:"person not found"});
                }
                res.json(updateUser);
            } catch (error) {
                console.error(error);
                res.json("Person updated");
            }
        }