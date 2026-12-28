//<!--
function CheckLogin(User,Pass)
{

  if(User > "" && Pass > "")
  {
    return self.location.href='405.html';
  }
  else
  {
    document.Login.UserName.value = "";
    document.Login.PassWord.value = ""
  }

}
//-->