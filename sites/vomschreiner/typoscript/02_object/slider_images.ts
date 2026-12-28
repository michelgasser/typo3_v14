/* 
 * BEHALTEN: nimt ein default bild
 */
obj.slider_images = COA
obj.slider_images {
  
  wrap = <div id="slider" class="nivoSlider">|</div>

  10 = TEXT
  10.value = <img src="{$vomschreiner_site}/images/titel_bild/default.jpg" />
  10.override {
    data = levelmedia:-1
    split {
      token = ,
      cObjNum = 1
      cObjNum = 1|*|2|*|
      1 {
        10 = IMAGE
        10.file = {$vomschreiner_site}/images/titel_bild/default.jpg
        10.file {
          // Define path to the images.
          import = uploads/media/
          import {
            // If there are no images on this page, search recursively
            // down the page tree.
            data = levelmedia:-1

            // Enter the field, in which the image is defined.
            field = media

            // Define which of the images will be displayed,
            // in this case the first it encounters.
            current = 1
            
            required = 1
          }
          treatIdAsReference = 1
          
          width = 387px
          height = 283px
        }
        10.params = class="first"
      }
      2 < .1
      2 {
        10.params = class="next"
      }
    }
  }
}


/* 
 * BEHALTEN: holt das bild aus der unteren ebene
 */
obj.slider_images_1 = COA
obj.slider_images_1 {
  wrap = <div class="theme-default"><div id="slider" class="nivoSlider">|</div></div>

  10 = TEXT
  10.data = levelmedia:-1, slide
  10.split {
    token = ,
    cObjNum = 1
    cObjNum = 1|*|2|*|
    1 {
      10 = IMAGE
      #10.file = GIFBUILDER
      10.file = {$vomschreiner_site}/images/titel_bild/default.jpg
      10.file {
        //import.current = 1
        //import = uploads/media/
        # Define path to the images.
        import = uploads/media/
        import {
          // If there are no images on this page, search recursively
          // down the page tree.
          data = level:-1, slide

          // Enter the field, in which the image is defined.
          field = media

          // Define which of the images will be displayed,
          // in this case the first it encounters.
          listNum = 0
        }
        
        width = 387px
        height = 283px
      }
      10.params = class="first"
    }
    2 < .1
    2 {
      10.params = class="next"
    }
  }
}
