// Basierend auf FLUIDTEMPLATE
// Allgemeine Seiteneigenschaften
config {
  #doctype = <!DOCTYPE html>
  doctype = <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">
  doctypeSwitch = 0
  
  #htmlTag_setParams = xmlns="http://www.w3.org/1999/xhtml" xml:lang="de" lang="de"
  htmlTag_setParams = xml:lang="de" xmlns="http://www.w3.org/1999/xhtml"
  
  #noPageTitle = 0
  #noPageTitle = 1
  noPageTitle = 2
  
  #doctype = xhtml_trans
  #doctype = xhtml_strict
  #metaCharset = utf-8
  #additionalHeaders = Content-Type:text/html;charset=utf-8
  
  #htmlTag_langKey = de-de
  #language = de
  #locale_all = de_DE
  
  sourceopt.enabled = 1
  sourceopt.removeBlurScript = 1
  sourceopt.removeGenerator = 1
  
  // Kommentare die von Typo3 für die einzelne Inhaltsblöcke
  // eingefügt werden, unterbindet man mit dieser Anweisung
  disablePrefixComment = 1
  
  #disableAllHeaderCode = 1
  
  #xmlprologue = none
  #xhtml_cleaning = all
  #no_cache = 0
  #admPanel = 0
  
  #removeDefaultJS = 1
  #removeDefaultCSS = 1
  
  // Kommentare ausblenden
  #disablePrefixComment = 1
  
  // wandelte alle CSS in Files um
  #disableImgBorderAttr = 1
  #index_enable = 1
  
  headerComment (
    by vomschreiner
  )
}

page = PAGE
page {
  shortcutIcon = fileadmin/favicon/vomschreiner/favicon.ico
  
  // Meta-Tags angeben
  meta {
    keywords {
      field = keywords
      ifEmpty = vomschreiner
    }
    author {
      field = author
      ifEmpty = Michel Gasser
    }
    description {
      field = description
      ifEmpty = vomschreiner
    }
    copyright {
      field = copyright
      ifEmpty = vomschreiner.ch
    }
    robots {
      field = robots
      ifEmpty = index, follow
    }
    #viewport {
    #  field = viewport
    #  #ifEmpty = width=device-width, initial-scale=1.0
    #  ifEmpty = width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no
    #}
    MSSmartTagsPreventParsing = true
    imagetoolbar  = false
  }

  headerData {
    5 = TEXT
    5 {
      field = title
      noTrimWrap = | <title>| @ {$vomschreiner_url}</title> |
    }
    10 = TEXT
    10.value (

<link rel="start" href="https://{$vomschreiner_url}/" title="Startseite" />
<link rel="copyright" href="https://{$vomschreiner_url}" title="Kontakt und Impressum" />

<link rel="icon" href="https://{$vomschreiner_url}/fileadmin/favicon/vomschreiner/favicon.ico" type="image/x-icon" />
<link rel="shortcut icon" href="https://{$vomschreiner_url}/fileadmin/favicon/vomschreiner/favicon.ico" type="image/x-icon" />

<script type="text/javascript" src="/fileadmin/tools/jquery/jquery-1.7.1.min.js"></script>
<script type="text/javascript" src="/fileadmin/tools/nivo-slider/jquery.nivo.slider.pack.js"></script>
    
    )
    20 = TEXT
    20.value (
    
<script type="text/javascript">
  jQuery(window).load(function(){
    if(jQuery(".next").length > 0) {
        jQuery("#slider").nivoSlider( {
          effect:"fade",
          slices:15,
          boxCols:8,
          boxRows:4,
          animSpeed:500,
          pauseTime:3000,
          startSlide:0,
          directionNav:true,
          directionNavHide:true,
          controlNav:true,
          controlNavThumbs:false,
          controlNavThumbsFromRel:true,
          keyboardNav:true,
          pauseOnHover:true,
          manualAdvance:false
      });
    }
  });
</script>
    )
  }
  
  10 = FLUIDTEMPLATE
  10 {
    file = {$vomschreiner_site}/templates/template.html
    partialRootPath = {$vomschreiner_site}/partials
    layoutRootPath = {$vomschreiner_site}/layouts
    
    variables {
      top < styles.content.get
      top.select.where = colPos=3
      
      left < styles.content.get
      left.select.where = colPos=1
      
      center < styles.content.get
      center.select.where = colPos=0
      
      right < styles.content.get
      right.select.where = colPos=2
      
      footer < styles.content.get
      footer.select.where = colPos=4
    }
  }
  
  #includeCSS.bootstrap = /fileadmin/tools/bootstrap-3.3.6/css/bootstrap.min.css
  includeCSS.vomschreiner = /{$vomschreiner_site}/css/vomschreiner_v2.0.css
  includeCSS.vomschreiner.media = screen
  includeCSS.slider = /fileadmin/tools/nivo-slider/nivo-slider.css
  includeCSS.slider.media = screen
  includeCSS.slider_vomschreiner = /fileadmin/tools/nivo-slider/themes/vomschreiner/vomschreiner.css
  includeCSS.slider_vomschreiner.media = screen

  #includeJSFooter.jquery = /fileadmin/tools/jquery/jquery-3.1.1.min.js
  #includeJSFooter.bootstrap = /fileadmin/tools/bootstrap-3.3.7/js/bootstrap.min.js
  #includeJSFooter.slidert = /fileadmin/tools/nivo-slider/jquery.nivo.slider.pack.js
}

# remove Default-CSS-Style
plugin.tx_cssstyledcontent._CSS_DEFAULT_STYLE >
plugin.tx_veguestbook_pi1._CSS_DEFAULT_STYLE >
plugin.tt_news._CSS_DEFAULT_STYLE >
plugin.tx_indexedsearch._CSS_DEFAULT_STYLE >
plugin.tx_felogin_pi1._CSS_DEFAULT_STYLE >
# usw, usw, ...
