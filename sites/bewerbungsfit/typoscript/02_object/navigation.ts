obj.navbar = HMENU
obj.navbar {
  entryLevel = 0

  1 = TMENU
  1 {
    expAll = 1
    noBlur = 1

    NO {
      allWrap.insertData=1
      allWrap = <li class="mylevel1 {field:subtitle}"> | </li>
      stdWrap.dataWrap = <span>|</span>
    }

    IFSUB = 1
    IFSUB {
      allWrap = <li class="nav-header"> | </li>
      doNotLinkIt = 1
    }

    ACT < .NO
    ACT = 1
    ACT.allWrap = <li class="{field:subtitle} active mylevel1">|</li>

    ACTIFSUB < .IFSUB
  }
  
  2 = TMENU
  2 {
    noBlur = 1
    expAll = 1

    NO {
      allWrap = <li class="mylevel2 {field:subtitle}"> | </li>
    }

    ACT < .NO
    ACT = 1
    ACT.allWrap = <li class="mylevel2 {field:subtitle} active"> | </li>
  }
}