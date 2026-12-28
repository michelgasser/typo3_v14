// Basierend auf FLUIDTEMPLATE
// Allgemeine Seiteneigenschaften
config {
  // typoscript debugging
  // admPanel = 1
  // contentObjectExceptionHandler = 0
  
  // simulateStaticDocuments = 0
  // tx_realurl_enable = 1
  
  doctype = <!DOCTYPE html>
  doctypeSwitch = 0
  
  // noPageTitle = 0
  // noPageTitle = 1
  noPageTitle = 2

  // baseURL = https://{$textuell_url}
  
  // doctype = xhtml_trans
  // doctype = xhtml_strict
  // metaCharset = utf-8
  // additionalHeaders = Content-Type:text/html;charset=utf-8
  
  // htmlTag_langKey = de-de
  // language = de
  // locale_all = de_DE
  locale_all = de_DE.UTF-8
  
  sourceopt.enabled = 1
  sourceopt.removeBlurScript = 1
  sourceopt.removeGenerator = 1
  
  // Kommentare die von Typo3 für die einzelne Inhaltsblöcke
  // eingefügt werden, unterbindet man mit dieser Anweisung
  disablePrefixComment = 1
  
  // disableAllHeaderCode = 1
  
  // xmlprologue = none
  // xhtml_cleaning = all
  // no_cache = 0
  // admPanel = 0
  
  // removeDefaultJS = 1
  // removeDefaultCSS = 1
  
  // Kommentare ausblenden
  // disablePrefixComment = 1
  
  // wandelte alle CSS in Files um
  // disableImgBorderAttr = 1
  // index_enable = 1
  
  headerComment (
    by textuell
  )
  
  
  absRefPrefix = auto
  cache_period = 86400
  debug = 0
  disablePrefixComment = 1
  doctype = html5
  extTarget =
  index_enable = 1
  index_externals = 1
  index_metatags = 1
  inlineStyle2TempFile = 1
  intTarget =
  linkVars = L
  metaCharset = utf-8
  no_cache = 0
  pageTitleFirst = 1
  prefixLocalAnchors = all
  removeDefaultJS = 0
  renderCharset = utf-8
  sendCacheHeaders = 1
  uniqueLinkVars = 1

  // Disable image upscaling
  noScaleUp = 1

  // Compression and concatenation of CSS and JS Files
  compressCss = 0
  compressJs = 0
  concatenateCss = 0
  concatenateJs = 0
}

page = PAGE
page {
  shortcutIcon = fileadmin/favicon/textuell/favicon.ico
  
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
      ifEmpty = textuell
    }
    copyright {
      field = copyright
      ifEmpty = textuell.ch
    }
    robots {
      field = robots
      ifEmpty = index, follow
    }
    viewport {
      field = viewport
      // ifEmpty = width=device-width, initial-scale=1.0
      ifEmpty = width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no
    }
    // MSSmartTagsPreventParsing = true
    // imagetoolbar  = false
  }

  headerData {
    5 = TEXT
    5 {
      field = title
      noTrimWrap = | <title> | @ {$textuell_url}</title>|
    }
    10 = TEXT
    10.value (
<link rel="start" href="https://{$textuell_url}/" title="Startseite" />
<link rel="copyright" href="https://{$textuell_url}" title="Kontakt und Impressum" />
<link rel="icon" href="https://{$textuell_url}/fileadmin/favicon/textuell/favicon.ico" type="image/x-icon" />
<link rel="shortcut icon" href="https://{$textuell_url}/fileadmin/favicon/textuell/favicon.ico" type="image/x-icon" />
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
    file = {$textuell_site}/templates/template.html
    partialRootPath = {$textuell_site}/partials
    layoutRootPath = {$textuell_site}/layouts
    
    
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
  
  includeCSS.bootstrap = /fileadmin/tools/bootstrap-3.3.7/css/bootstrap.min.css
  includeCSS.bootstrap.media = all
  includeCSS.textuell = /{$textuell_site}/css/textuell_v02.css
  includeCSS.textuell.media = all
  includeCSS.print = /{$textuell_site}/css/print.css
  includeCSS.print.media = print, embossed
}

# remove Default-CSS-Style
plugin.tx_cssstyledcontent._CSS_DEFAULT_STYLE >
plugin.tx_veguestbook_pi1._CSS_DEFAULT_STYLE >
plugin.tt_news._CSS_DEFAULT_STYLE >
plugin.tx_indexedsearch._CSS_DEFAULT_STYLE >
plugin.tx_felogin_pi1._CSS_DEFAULT_STYLE >
# usw, usw, ...
