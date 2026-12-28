// Basierend auf FLUIDTEMPLATE
// Für die Responsive Images wird diese Extension verwendet:
// https://blog.marketing-factory.de/typo3/responsive-images-mit-typo3-recap-der-tugdus-2019-04/
// https://github.com/codemonkey1988/responsive-images/
//
// Ich hab die Extension 'sms_responsive_images' im Einsatz (weil sie über das downloadcenter verfügbar ist).
//
// Allgemeine Seiteneigenschaften
config {
  #doctype = <!DOCTYPE html>
  #doctypeSwitch = 0
  
  #noPageTitle = 0
  #noPageTitle = 1
  noPageTitle = 2
  
  #doctype = xhtml_trans
  #doctype = xhtml_strict
  #metaCharset = utf-8
  #additionalHeaders = Content-Type:text/html;charset=utf-8
  
  #htmlTag_langKey = de-de
  #language = de
  #locale_all = de_DE.UTF-8

  #sys_language_uid = 1
  #language = de
  #locale_all = de_DE.UTF-8
  #language = de
  #locale_all = German
  #htmlTag_langKey = de
  #htmlTag_langKey = de-DE
  htmlTag_langKey = de
  
  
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
    by bewerbungsfit
  )
}

lib.contentElement.layoutRootPaths.10 = fileadmin/sites/bewerbungsfit_test/layouts/
lib.contentElement.templateRootPaths.10 = fileadmin/sites/bewerbungsfit_test/templates/
lib.contentElement.partialRootPaths.10 = fileadmin/sites/bewerbungsfit_test/partials/

page = PAGE
page {
  
  shortcutIcon = fileadmin/favicon/bewerbungsfit/favicon.ico
  
  // Meta-Tags angeben
  meta {
    keywords {
      field = keywords
      ifEmpty = Claudia Jutzi, Claudia, Jutzi, Bewerbungsfit, Bewerbung, Bewerbungen, bewerben, schreiben, Schreiben, Dossier, Unterlagen, Dokumente, Foto, Beratung, Hilfe, Tipps, Bewerbungsschreiben, Bewerbungsunterlagen, Bewerbungsdokumente, Bewerbungsberatung, Bewerbungsdossier, Bewerbungsfoto, Bewerbungsfotos, Arbeitszeugnis, Zeugnis, Zeugnis Codes, Schreiben Bewerbung, Bewerbung schreiben, Bewerbungen schreiben, Schreiben Bewerbungen, meine Bewerbung, persönliche Bewerbung, individuelle Bewerbung, Bewerbung erstellen, Bewerbungsprofi, Bewerbung Raster, wettbewerbsfähige Unterlagen, Lebenslauf, CV, CV schreiben, CV erstellen, curriculum vitae, Lebenslauf, Kompetenzprofil, Motivationsschreiben, Check Bewerbungsunterlagen, Schüler, Student, Azubi, Wiedereinsteiger, Berufserfahrener, Fachkraft, Führungskraft, Geschäftsleiter, Experte, Stelle, Job, Jobs, Jobsuche, Stellensuche, Stellen, Arbeit, perfekt, perfekte
    }
    author {
      field = author
      ifEmpty = Michel Gasser
    }
    description {
      field = description
      ifEmpty = Bewerben ist keine Nebensache. Machen Sie sich noch heute bewerbungsfit!
    }
    contact {
      field = contact
      ifEmpty = office@bewerbungsfit.ch
    }
    copyright {
      field = copyright
      ifEmpty = © 2012 Claudia Jutzi und bewerbungsfit.ch
    }
    robots {
      field = robots
      ifEmpty = noindex, nofollow
      #ifEmpty = index, follow
    }
    googlebot {
      field = googlebot
      ifEmpty = nosnippet, nofollow
    }
    viewport {
      field = viewport
      #ifEmpty = width=device-width, initial-scale=1.0
      ifEmpty = width=device-width, initial-scale=1
      #ifEmpty = width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no
    }
    #MSSmartTagsPreventParsing = true
    #imagetoolbar  = false
  }

  headerData {
    5 = TEXT
    5 {
      field = title
      #noTrimWrap = |<title>| @ {$bewerbungsfit_url}</title>|
      noTrimWrap = |<title>Bewerben mit Erfolg - |</title>|
    }
    10 = TEXT
    10.value (

<link rel="start" href="https://{$bewerbungsfit_url}/" title="Startseite" />

<link rel="icon" href="https://{$bewerbungsfit_url}/fileadmin/favicon/bewerbungsfit/favicon.ico" type="image/x-icon" />
<link rel="shortcut icon" href="https://{$bewerbungsfit_url}/fileadmin/favicon/bewerbungsfit/favicon.ico" type="image/x-icon" />
<meta http-equiv="imagetoolbar" content="no" />
<meta http-equiv="cache-control" content="no-cache" />
<meta http-equiv="content-language" content="de" />
<meta http-equiv="expires" content="0" />
<meta http-equiv="pragma" content="no-cache" />

    )
    
#    10 = TEXT
#    10.value (
#<link rel="copyright" href="https://{$bewerbungsfit_url}" title="Kontakt und Impressum" />
#<link rel="start" href="https://{$bewerbungsfit_url}/" title="Startseite" />
#<link rel="copyright" href="https://{$bewerbungsfit_url}" title="Kontakt und Impressum" />
#    
#<link rel="icon" href="https://{$bewerbungsfit_url}/fileadmin/favicon/bewerbungsfit/favicon.ico" type="image/x-icon" />
#<link rel="shortcut icon" href="https://{$bewerbungsfit_url}/fileadmin/favicon/bewerbungsfit/favicon.ico" type="image/x-icon" />
#
#<meta http-equiv="imagetoolbar" content="no" />
#
#    )

    11 = TEXT
    11 {
      # Timestamp der letzten Änderung holen
      data = page : SYS_LASTCHANGED
      # Datumsformat nach ISO 8601: 2001-12-15T08:49:37+02:00
      date = c
      # Metatag 'Last-Modified' erzeugen
      #wrap = <meta name="last-modified" content="|" />
      noTrimWrap (
|
<meta name="last-modified" content="|" />
      )
    }

#    20 = TEXT
#    20 {
#      typolink {
#        # Aktuelle Seite
#        parameter.data = TSFE:id
#        # Gib nur die URL zurück
#        returnLast = url
#        # Erstelle eine absolute URL
#        forceAbsoluteUrl = 1
#        # Fügt alle GET-Parameter hinzu, wie z.B. tt_news, L und auch cHash
#        addQueryString = 1
#        addQueryString.method = GET
#        # Schliesst bestimmte Parameter aus, z.B. cHash oder auch backPid von tt_news
#        addQueryString.exclude = cHash,backPid
#      }
#      # Wrappen und mit dem richtigen Tag einbinden. 
#      # Das Leerzeichen nach dem öffnenden Tag bitte entfernen
#      noTrimWrap (
#|
#<link rel="canonical" href="|" />
#|
#      )
#    }
  }
  
  
  10 = FLUIDTEMPLATE
  10 {
    
    file = {$bewerbungsfit_site}/templates/template.html
    partialRootPath = {$bewerbungsfit_site}/partials
    layoutRootPath = {$bewerbungsfit_site}/layouts
    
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
  includeCSS.textuell = /{$bewerbungsfit_site}/css/bewerbungsfit_v02.css
  includeCSS.googlefont = http://fonts.googleapis.com/css?family=Irish+Grover
  
  #includeJSFooter.jquery = fileadmin/tools/jquery/jquery-3.2.0.min.js
  #includeJSFooter.bootstrap = fileadmin/tools/bootstrap-3.3.7/js/bootstrap.min.js
}

# remove Default-CSS-Style
#plugin.tx_cssstyledcontent._CSS_DEFAULT_STYLE >
#plugin.tx_veguestbook_pi1._CSS_DEFAULT_STYLE >
#plugin.tt_news._CSS_DEFAULT_STYLE >
#plugin.tx_indexedsearch._CSS_DEFAULT_STYLE >
#plugin.tx_felogin_pi1._CSS_DEFAULT_STYLE >
# usw, usw, ...
