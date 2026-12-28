obj.navbar = HMENU
obj.navbar {
  entryLevel = 0

  1 = TMENU
  1 {
    wraper = <ul class="nav navbar-nav"> | </ul>
    NO = 1
    NO {
      wrapItemAndSub = <li> | </li>
      stdWrap.htmlSpecialChars = 1
      ATagTitle.field = title
    }
    ACT < .NO
    ACT {
      wrapItemAndSub = <li class="active"> | </li>
    }
  }
}
