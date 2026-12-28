obj.navbar = HMENU
obj.navbar {
  entryLevel = 0

  1 = TMENU
  1 {
    expAll = 1
    noBlur = 1
    #wrap = <ul class="nav nav-list small visible-xs visible-sm">|</ul>
    #<div class="collapse navbar-collapse big hidden-xs visible-sm visible-md visible-lg pull-right">
    #<div class="collapse navbar-collapse small visible-xs hidden-sm hidden-md hidden-lg pull-right">
    #wrap = <ul class="nav">|</ul>
    #wraper = <ul class="nav navbar-nav"> | </ul>
    #wrap = <ul class="nav big navbar-nav navbar-right">|</ul>
    NO {
      ATagTitle.field = title
      allWrap.insertData=1
      allWrap = <li class="mylevel1 {field:subtitle}"> | </li>
      #stdWrap.dataWrap = <i class="glyphicon glyphicon-{field:title} color"></i><span>|</span>
      #stdWrap.dataWrap = <i class="glyphicon glyphicon-{field:subtitle} color"></i><span>|</span>
      stdWrap.dataWrap = <span>|</span>
    }

    #RO < .NO
    #RO = 1
    #RO.allWrap = <li> | </li>

    IFSUB = 1
    IFSUB {
      allWrap = <li class="nav-header"> | </li>
      #ATagBeforeWrap = 0
      #ATagParams = class="dropdown-toggle" data-toggle="dropdown" target="_self"
      doNotLinkIt = 1
      #stdWrap.wrap = |<b class="caret"></b>
    }

    ACT < .NO
    ACT = 1
    ACT.allWrap = <li class="{field:subtitle} active mylevel1">|</li>

    ACTIFSUB < .IFSUB
    #ACTIFSUB = 1
    #ACTIFSUB {
      #wrapItemAndSub = <li class="nav-header active"> | </li>
      #ATagBeforeWrap = 1
      #ATagParams = class="dropdown-toggle" data-toggle="dropdown" target="_self"
    #}
  }
  
  2 = TMENU
  2 {
    noBlur = 1
    expAll = 1

    NO {
      ATagTitle.field = subtitle//title
      allWrap = <li class="mylevel2 {field:subtitle}"> | </li>
    }

    #RO < .NO
    #RO = 1
    #RO.allWrap = <li> | </li>

    ACT < .NO
    ACT = 1
    ACT.allWrap = <li class="mylevel2 {field:subtitle} active"> | </li>
  }
}

/*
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
*/
