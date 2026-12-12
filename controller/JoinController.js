import { UpdateMembershipStatus } from "../database/user_db.js"

async function DisplayJoin(req,res)
{
    let message
    if (req.user)
    {
        res.render("join")
    }

    else{
        
        message = "First Login to join the club"
        res.render("404",{messages:message})
    }
}

async function JoinController(req,res)
{
    let username = req.user?.user_name

   let {clubpass} = req.body
   console.log(clubpass)

   if (clubpass == process.env.Club_Pass)
   {
        try{
            let status = await UpdateMembershipStatus(username)
            if (status)
            {
                res.redirect("/home/")
            }
            else{
                res.render("404",{messages:"Membership update failed"})
            }
        }
        catch(error)
        {
            console.error(error)
        }
   }

   else{
        res.render("404",{messages:"Incorrect pass"})
   }
    
}


async function LeaveClub(req,res)
{
    let username = req.user?.user_name

    try{
        let status = await UpdateMembershipStatus(username)
        if (status)
        {
            res.redirect("/home/")
        }
        else{
            res.render("404",{messages:"Membership update failed"})
        }
    }
    catch(error)
    {
        console.error(error)
    }
    
}
    

export {DisplayJoin, JoinController, LeaveClub} 