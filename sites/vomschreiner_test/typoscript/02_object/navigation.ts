obj.navbar = HMENU
obj.navbar {
  entryLevel = 0
  wrap = <div class="cMENU_1">|</div>

  1 = TMENU
  1 {
    noBlur = 1
    expAll = 1
    wrap = <ul> | </ul>

    NO {
      ATagTitle.field = subtitle//title
      wrapItemAndSub = <li class="cLEVEL1_NO"> | </li>
    }

    RO < .NO
    RO = 1
    RO.wrapItemAndSub = <li class="cLEVEL1_RO"> | </li>

    IFSUB = 1
    IFSUB {
      wrapItemAndSub = <li class="cLEVEL1_IFSUB"> | </li>
      allWrap = | <!--<![endif]-->
      linkWrap = |<!--[if gte IE 7]><!-->
      ATagBeforeWrap = 1
    }

    ACT < .NO
    ACT = 1
    ACT.wrapItemAndSub = <li class="cLEVEL1_ACT"> | </li>

    ACTIFSUB < .IFSUB
    ACTIFSUB = 1
    ACTIFSUB.wrapItemAndSub = <li class="cLEVEL1_ACTIFSUB"> | </li>
  }
  2 = TMENU
  2 {
    noBlur = 1
    expAll = 1
    wrap = <!--[if lte IE 6]><table><tr><td><![endif]--><ul> | </ul><!--[if lte IE 6]></td></tr></table></a><![endif]-->

    NO {
      ATagTitle.field = subtitle//title
      wrapItemAndSub = <li class="cLEVEL2_NO"> | </li>
    }

    RO < .NO
    RO = 1
    RO.wrapItemAndSub = <li class="cLEVEL2_RO"> | </li>

    ACT < .NO
    ACT = 1
    ACT.wrapItemAndSub = <li class="cLEVEL2_ACT"> | </li>
    
/*
    IFSUB = 1
    IFSUB {
      wrapItemAndSub = <li class="cLEVEL2_IFSUB"> | </li>
      allWrap = | <!--<![endif]-->
      linkWrap = |<!--[if gte IE 7]><!-->
      ATagBeforeWrap = 1
    }

    ACTIFSUB < .IFSUB
    ACTIFSUB = 1
    ACTIFSUB.wrapItemAndSub = <li class="cLEVEL2_ACTIFSUB"> | </li>
*/
  }

}



////////////////////////////////
// Menu 2
////////////////////////////////
obj.menu_2_row_1 = HMENU 
obj.menu_2_row_1 { 
  entryLevel = 2
  begin      = 1
  maxItems   = 4

  1 = TMENU
  1 {
    expAll = 1
    wrap = <ul class="cMENU_2_ROW">|</ul>
    
    NO = 1
    NO {
      allWrap = <li>|</li>
      stdWrap.cObject = COA
      stdWrap.cObject {
        10 = FILES
        10 {
          references {
            table = pages
            fieldName = media
            #Seiten-ID ubergabe
            uid.dataWrap= {field:uid}
          }
          begin = 0
          maxItems = 1
          renderObj = IMAGE
          renderObj {
            file = {$vomschreiner_site}/images/titel_bild/default.jpg
            file {
              width = 45c
              height = 31c
              maxW = 45c
              maxH = 31c
              params = -colorspace GRAY -sharpen 40 -quality 90
              import.data = file:current:publicUrl
            }
            file.treatIdAsReference=1
            altText.field = title
          }
        }
      }
    }
    ACT < .NO
    ACT {
      allWrap = <li class="active">|</li>
      ATagParams = class="active"
      stdWrap.cObject.10.renderObj.file.params = -colorspace RGB
    }
  }
}

obj.menu_2_row_2 < obj.menu_2_row_1
obj.menu_2_row_2.begin = 5

obj.menu_2_row_3 < obj.menu_2_row_1
obj.menu_2_row_3.begin = 9

obj.menu_2_row_4 < obj.menu_2_row_1
obj.menu_2_row_4.begin = 13
