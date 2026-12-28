obj.content < styles.content.get
/*
lib.dynamicContent = COA
lib.dynamicContent {
   10 = LOAD_REGISTER
   10.colPos.cObject = TEXT
   10.colPos.cObject {
      field = colPos
      ifEmpty.cObject = TEXT
      ifEmpty.cObject {
         value.current = 1
         ifEmpty = 0
      }
   }
   20 = CONTENT
   20 {
      table = tt_content
      select {
         orderBy = sorting
         where = colPos={register:colPos}
         where.insertData = 1
      }
   }
   90 = RESTORE_REGISTER
}
*/

#obj.navbar = HMENU
#obj.navbar {
/*
tt_content.image.20 = USER
tt_content.image.20 {
  renderMethod = noWraps
  imageStdWrapNoWidth.wrap = <div class="bla1 bild"> | </div>
  #layoutKey = srcset

  # Clear default source collection
  1.sourceCollection >
  # Define image sizes that should be provided for each content image
  1.sourceCollection {
    # For high-column layouts on big screens
    tiny {
      width = 160
      maxW < .width
      srcsetCandidate = 160w
      dataKey = tiny
    }
    # For small low-dpi devices or column layouts
    extrasmall {
      width = 320
      maxW < .width
      srcsetCandidate = 320w
      dataKey = extrasmall
    }
    # For medium low-dpi devices (e. g. iPad)
    small {
      width = 460     
      maxW < .width
      srcsetCandidate = 460w
      dataKey = small
    }
    # For big low-dpi devices (e. g. desktop computers)
    normal {
      width = 600     
      maxW < .width
      srcsetCandidate = 600w
      dataKey = normal
    }
    # For small high-dpi devices (e. g. iPhone 6)
    medium {
      width = 780
      maxW < .width
      srcsetCandidate = 780w
      dataKey = medium
    }
    # For medium high-dpi devices (e. g. iPad Retina)
    large {
      width = 920
      maxW < .width
      srcsetCandidate = 920w
      dataKey = large
    }
    # For small high-dpi devices (e. g. iPhone 6+)
    extralarge {
      width = 1100
      maxW < .width
      srcsetCandidate = 1100w
      dataKey = extralarge
    }
    # For big high-dpi devices (e. g. Mac Retina)
    huge {
      width = 1200
      maxW < .width
      srcsetCandidate = 1200w
      dataKey = huge

      # Works since TYPO3 7.5
      quality = 60
    }
  }

  1.layout {  

    # Default layout for 1-column images
    srcset {
      element.wrap = <img src="###SRC###" srcset="###SRC### ###WIDTH###w,###SOURCECOLLECTION###" sizes="|"###PARAMS######ALTPARAMS######SELFCLOSINGTAGSLASH###>
      element = (min-width: 1020px) 600px, (min-width: 740px) 460px, calc(100vw - 20px)
    }

    # Layout for 2-column images
    srcset2col < .srcset
    srcset2col.element = (min-width: 1020px) 288px, (min-width: 740px) 221px, (min-width: 480px) 50vw, calc(100vw - 20px)

    # Layout for 3-column images
    srcset3col < .srcset
    srcset3col.element = (min-width: 1020px) 186px, (min-width: 740px) 143px, (min-width: 480px) 33vw, calc(100vw - 20px)

    # Layout for 4-column images
    srcset4col < .srcset
    srcset4col.element = (min-width: 1020px) 132px, (min-width: 740px) 221px, (min-width: 480px) 50vw, calc(100vw - 20px)
  }

  # Clear default layout key
  1.layoutKey >  
  # Decide which responsive layout should be used in each case
  1.layoutKey {  
    cObject = CASE
    cObject {
      # First use content type to differentiate
      key.field = CType

      # Use specific srcset layout for each column layout
      default = CASE
      default {
        key.field = imagecols

        default = TEXT
        default.value = srcset
        2 = TEXT
        2.value = srcset2col
        3 = TEXT
        3.value = srcset3col
        4 = TEXT
        4.value = srcset4col
      }

      # For textpic content, images are already at 50% width, so
      # different layouts will be used
      textpic = CASE
      textpic {
        key.field = imagecols

        default = TEXT
        default.value = srcset2col
        2 = TEXT
        2.value = srcset4col
      }
    }
  }


  layout {
    # above-center
    default = TEXT
    default.value = <div class="bla2.0 csc-textpic csc-textpic-center csc-textpic-above###CLASSES###">###IMAGES######TEXT###</div>
    
    # above-right
    1.value = <div class="bla2.1 csc-textpic csc-textpic-right csc-textpic-above###CLASSES###">###IMAGES######TEXT###</div>

    # above-left
    2.value = <div class="bla2.2 csc-textpic csc-textpic-left csc-textpic-above###CLASSES###">###IMAGES######TEXT###</div>

    # below-center
    8.value = <div class="bla2.8 csc-textpic csc-textpic-center csc-textpic-below###CLASSES###">###TEXT######IMAGES###</div>

    # below-right
    9.value = <div class="bla2.9 csc-textpic csc-textpic-right csc-textpic-below###CLASSES###">###TEXT######IMAGES###</div>

    # below-left
    10.value = <div class="bla2.10 csc-textpic csc-textpic-left csc-textpic-below###CLASSES###">###TEXT######IMAGES###</div>

    # intext-right-nowrap
    #25.value = <div class="bla2.25 csc-textpic csc-textpic-intext-right-nowrap###CLASSES###">###IMAGES###<div style="margin-right:{register:rowWidthPlusTextMargin}px;">###TEXT###</div></div>
    25 = TEXT
    25.value = <div class="col-md-8 textpic-intext-right-nowrap###CLASSES###">###TEXT###</div><div class="col-md-4">###IMAGES###</div>    
    25.insertData = 1
    
    # intext-left-nowrap
    #26.value = <div class="bla2.26 csc-textpic csc-textpic-intext-left-nowrap###CLASSES###">###IMAGES###<div style="margin-left:{register:rowWidthPlusTextMargin}px;">###TEXT###</div></div>
    26 = TEXT
    26.value = <div class="col-md-4 textpic-intext-left-nowrap###CLASSES###">###IMAGES###</div><div class="col-md-8">###TEXT###</div>  
    26.insertData = 1
  }
}


tt_content.textpic{
  20 {
    text.wrap = <div class="bla3 title and text"> | </div>
    text.10.10.stdWrap.dataWrap = <div class="bla4 title"> | </div>
    stdWrap.outerWrap = <div class="bla5 alles"> | </div>
  }
}
*/

/*
obj.content = HMENU
obj.content {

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
*/
