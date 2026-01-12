const express=require('express');
const app=express();
const path=require('path');

app.set("view engine", "ejs"); 
app.use(express.urlencoded({ extended: true })); 
app.set("views", path.join(__dirname, "/views"));
app.use(express.static("public")); 

const port=3000;
 var nextid=2;
var posts = [
  {
    id:1,
    title: "SIVA",
    content: "Smart work is better than hard work!!.."
  },
  {
    id:2,
    title: "MANI",
    content: "No one is better than you,it's just an oppurtunity.."
  }
];



app.get('/',(req,res)=>
{
    res.render('index.ejs',{posts});
});

app.get("/newPost",(req,res)=>
{
    res.render('new.ejs');
});

app.post('/newPost', (req, res) => {
  const { title, content } = req.body;
  nextid+=1;
  posts.push({id:nextid,title,content });
    // console.log(posts); 
  res.redirect('/');                
});


app.get("/postdetail/:id",(req,res)=>
{  
    const id=parseInt(req.params.id);
    const post=posts.find(p=>p.id === id);
    if(post)
    {
         res.render('postdetail.ejs',{post});
    }
    else{
        res.send('not found post');
    }
});


app.get("/edit/:id",(req,res)=>
{  
    const id=parseInt(req.params.id);
    const post=posts.find(p=>p.id === id);
    if(post)
    {
         res.render('edit.ejs',{post});
         redirect('/');
    }
    else{
        res.send('not found post');
    }
});

app.post('/edit/:id',(req,res)=>
{
   const id=parseInt(req.params.id);
    const post=posts.find(p=>p.id === id);
    if(post)
    {   
        const {id,title,content}=req.body;
        //  post.title = title;
        post.title=posts[id];
         post.content = content;
 
          if (typeof req.body.title !== 'undefined' && req.body.title !== '') 
            {
                post.title = req.body.title;
            }


         res.redirect('/');  
    }
    else{
        res.send('error while updating post');
    }
});

app.post('/delete/:id', (req, res) => {
    const id = parseInt(req.params.id);
    posts = posts.filter(p => p.id !== id);  // remove post with matching id
    res.redirect('/');
});



app.listen(port,()=>{

  console.log(`Server running at http://localhost:${port}`);

});
