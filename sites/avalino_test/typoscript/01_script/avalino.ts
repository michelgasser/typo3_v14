// Basierend auf FLUIDTEMPLATE
// Allgemeine Seiteneigenschaften
config {
  #contentObjectExceptionHandler = 0
  
  doctype = <!DOCTYPE html>
  doctypeSwitch = 0
  
  #noPageTitle = 0
  #noPageTitle = 1
  noPageTitle = 2
  
  #doctype = xhtml_trans
  #doctype = xhtml_strict
  metaCharset = UTF-8
  additionalHeaders = Content-Type:text/html;charset=utf-8
  
  htmlTag_langKey = de-de
  language = de
  locale_all = de_DE
  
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
    by avalino
  )
}


/*
plugin.tx_form.settings.yamlConfigurations {
    100 = EXT:fileadmin/sites/avalino/form/configuration/yaml/BaseSetup.yaml
}
 
module.tx_form.settings.yamlConfigurations {
    100 = EXT:fileadmin/sites/avalino/form/configuration/yaml/BaseSetup.yaml
}
*/


/*
plugin.tx_form {
    settings {
        yamlConfigurations {
            10 = EXT:fileadmin/sites/avalino/form/configuration/yaml/BaseSetup.yaml
        }
    }
}
*/
/*
            #20 = EXT:fileadmin/sites/avalino/form/configuration/yaml/FormEngineSetup.yaml
            #100 = EXT:fileadmin/sites/avalino/form/configuration/yaml/CustomFormSetup.yaml
*/
/*
module.tx_form {
    settings {
        yamlConfigurations {
            10 = EXT:fileadmin/sites/avalino/form/configuration/yaml/BaseSetup.yaml

        }
    }
}
*/
/*
            #20 = EXT:fileadmin/sites/avalino/form/configuration/yaml/FormEditorSetup.yaml
            #30 = EXT:fileadmin/sites/avalino/form/configuration/yaml/FormEngineSetup.yaml
            #100 = EXT:fileadmin/sites/avalino/form/configuration/yaml/CustomFormSetup.yaml
*/

page = PAGE
page {
  
  shortcutIcon = fileadmin/favicon/avalino/favicon.ico
  
  // Meta-Tags angeben
  meta {
    keywords {
      field = keywords
      ifEmpty = textuell
    }
    author {
      field = author
      ifEmpty = Michel Gasser
    }
    description {
      field = description
      ifEmpty = avalino
    }
    copyright {
      field = copyright
      ifEmpty = avalino.ch
    }
    robots {
      field = robots
      ifEmpty = index, follow
    }
    viewport {
      field = viewport
      #ifEmpty = width=device-width, initial-scale=1.0
      ifEmpty = width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no
    }
    #MSSmartTagsPreventParsing = true
    #imagetoolbar  = false
  }

  headerData {
    5 = TEXT
    5 {
      field = title
      noTrimWrap = | <title> | @ test.avalino.xlii.ch</title>|
    }
    10 = TEXT
    10.value (
<link rel="start" href="http://www.test.avalino.xlii.ch/" title="Startseite" />
<link rel="copyright" href="http://www.test.avalino.xlii.ch" title="Kontakt und Impressum" />

<link rel="icon" href="https://test.avalino.xlii.ch/favicon/avalino/favicon.ico" type="image/x-icon" />
<link rel="shortcut icon" href="https://test.avalino.xlii.ch/favicon/avalino/favicon.ico" type="image/x-icon" />
    
<script type="text/javascript" src="fileadmin/sites/avalino/js/FlipText.js"></script>

<meta http-equiv="imagetoolbar" content="no" />
    
    )
    
    #20 = TEXT
    #20.value (
    #<script type="text/javascript">
    #  setTimeout(function(){$('#myModal').modal('show');},3000);
    #  $('.modal').modal('show');
    #  
    #  $(window).load(function(){
    #    $('#myModal').modal('show');
    #  });
    #  $(document).ready(function() {
    #    $('#myModal').modal('show');
    #  });
    #
    #</script>
    #)
  }
  
  
  10 = FLUIDTEMPLATE
  10 {
    
    file = fileadmin/sites/avalino/templates/template.html
    partialRootPath = fileadmin/sites/avalino/partials
    layoutRootPath = fileadmin/sites/avalino/layouts
    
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
  
  includeCSS.bootstrap = fileadmin/tools/bootstrap-3.3.7/css/bootstrap.min.css
  includeCSS.bootstrap.media = all
  includeCSS.textuell = fileadmin/sites/avalino/css/textuell_v02.css
  includeCSS.textuell.media = all
  includeCSS.print = fileadmin/sites/avalino/css/print.css
  includeCSS.print.media = print, embossed
  
  #includeJSFooter.jquery = fileadmin/tools/jquery/jquery-3.2.0.min.js
  #includeJSFooter.bootstrap = fileadmin/tools/bootstrap-3.3.7/js/bootstrap.min.js
}

# remove Default-CSS-Style
plugin.tx_cssstyledcontent._CSS_DEFAULT_STYLE >
plugin.tx_veguestbook_pi1._CSS_DEFAULT_STYLE >
plugin.tt_news._CSS_DEFAULT_STYLE >
plugin.tx_indexedsearch._CSS_DEFAULT_STYLE >
plugin.tx_felogin_pi1._CSS_DEFAULT_STYLE >
# usw, usw, ...
