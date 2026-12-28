#typoscript debugging
config.admPanel=0


plugin.Tx_Formhandler.settings {
  #typoscript debugging
  debug = 0

  # This is the title of the predefined form shown in the dropdown box in the plugin options.
  name = The Textuell Formhandler

  # The formID setting is mandatory in combination with "enableFileRemoval=1". The formID is used to submit the right form on the page when clicking on the remove link.  
  formID = textuellform

  # All form fields are prefixed with this values (e.g. store-uploaded-files[name])
  formValuesPrefix = formhandler

  # START: evt wird dies nicht benötigt
  radioButtonFields = seiten
  checkBoxFields = anfrage
  addErrorAnchors = 1
  # END: evt wird dies nicht benötigt


  langFile.1 = TEXT
  langFile.1.value = {$formhandlerTextuell.rootPath}/lang/lang.xml

  templateFile = TEXT
  templateFile.value = {$formhandlerTextuell.rootPath}/html/step-1.html

  # The master template is a file containing the markup for specific field types or other sub templates (e.g. for emails).
  # You can use these predefined markups in your HTML template for a specific form.
  masterTemplateFile = TEXT
  masterTemplateFile.value = {$formhandlerTextuell.rootPath}/html/mastertemplate.html

  # If you use YAML, you don't need to include 1&2
  #cssFile {
  #  10 = TEXT
  #  10.value = {$formhandlerTextuell.rootPath}/css/textuell_form_v1.css
  #}


  isErrorMarker {
    global = TEXT
    global.value = {LLL:{$formhandlerTextuell.rootPath}/lang/lang.xml:error_occurred}
    global.insertData = 1
    default = _error
    field = TEXT
    field.value = Some message (filled into ###is_error_field###)
  }
  
  # These wraps define how an error message looks like. The message itself is set in the lang file.
  /*
  singleErrorTemplate {
    totalWrap = <div class="error">|</div>
    singleWrap = <span class="message">|</span>
  }
  */

  # These wraps define how the list of uploaded files for a single upload field looks like.
  singleFileMarkerTemplate {
    #totalWrap = <div class="uploadedfiles"><span class="uploadedfiles-label">###LLL:uploadedFiles###</span><ul class="fileupload-list">|</ul></div>
    #totalWrap = <dt class="uploadedfiles"><span class="uploadedfiles-label">###LLL:uploadedFiles###</span></dl><dd><ul class="fileupload-list">|</ul></dd>
    totalWrap = <span class="uploadedfiles-label">###LLL:uploadedFiles###</span><ul class="fileupload-list">|</ul>
    singleWrap = <li>|</li>
    showThumbnails = 0
  }

  /*
  markers {
    #10.data = GP:file
    file-link = COA
    file-link {
      10 = TEXT
      10.data = getIndpEnv:TYPO3_REQUEST_HOST
      20 = TEXT
      20.value = /fileadmin/user_upload/textuell/
      30 = TEXT
      30.value = file
    }
    file-link_1 = COA
    file-link_1 {
      10 = TEXT
      10.data = getIndpEnv:TYPO3_REQUEST_HOST
      20 = TEXT
      20.value = /fileadmin/user_upload/textuell/
      30 = TEXT
      30.data = GP:file
    }
  }
  */

  files {
    # Path to upload the files to (must exist!)
    #uploadFolder = uploads/formhandler/
    uploadFolder = fileadmin/user_upload/textuell

    search = ä, ,ö,ü,ß,Ä,Ö,Ü
    replace = ae,_,oe,ue,ss,Ae,Oe,Ue

    # Allows the user to remove a previously uploaded file
    enableFileRemoval = 1
    enableAjaxFileRemoval = 1

    # The default value of the link to remove a file would be "X".
    customRemovalText = TEXT
    customRemovalText {
      value = {$formhandlerTextuell.rootPath}/images/delete.png
      wrap = <img src="|" />
    }
  }

  # This PreProcessor clear the files in the initial upload folder ("uploads/formhandler/") which are older than 72 hours.
  preProcessors {
    1.class = Tx_Formhandler_PreProcessor_ClearTempFiles
    1.config {
      clearTempFilesOlderThan {
        value = 72
        unit = hours
      }
    }
  }

  # This block defines the error checks performed when the user hits submit.
  validators {
    1.class = Validator_Default
    1.config.fieldConf {
      name.errorCheck.1 = required
      
      email.errorCheck.1 = required
      email.errorCheck.2 = email
      
      fachbereich.errorCheck.1 = required
      anfrage.errorCheck.1 = required
      #seiten.errorCheck.1 = required
      
      message.errorCheck.1 = minLength
      message.errorCheck.1.value = 5

      file.errorCheck {
        # Max 3 files are allowed to be uploaded though this upload field
        1 = fileMaxCount
        1.maxCount = 3
        
        # Allow only the configured file extensions
        2 = fileAllowedTypes
        2.allowedTypes = pdf, doc, docx, jpg, png

        # Max size of a file 5MB
        3 = fileMaxSize
        3.maxSize = 5242880
      }
    }
  }


  finishers {
    # Finisher_Mail sends emails to an admin and/or the user.
    1.class = Finisher_Mail
    #1.class = Tx_Formhandler_Finisher_Mail
    1.config {
      checkBinaryCrLf = message
      #limitMailsToUser = 5
      admin {
        templateFile = TEXT
        templateFile.value = {$formhandlerTextuell.rootPath}/html/email-admin.html
        
        sender_email = {$formhandlerTextuell.email.admin.sender_email}
        sender_name = textuell
        to_email = {$formhandlerTextuell.email.admin.to_email}
        to_name = textuell
        replyto_email = email
        replyto_name = name
        
        subject = TEXT
        subject.data = LLL:{$formhandlerTextuell.rootPath}/lang/lang.xml:admin_email_subject
        attachment = file
      }
      user {
        templateFile = TEXT
        templateFile.value = {$formhandlerTextuell.rootPath}/html/email-user.html
        
        sender_email = {$formhandlerTextuell.email.admin.sender_email}
        sender_name = textuell
        to_email = email
        to_name = name
        #replyto_email = michel.gasser@outlook.com
        
        subject = TEXT
        subject.data = LLL:{$formhandlerTextuell.rootPath}/lang/lang.xml:user_email_subject
      }
    }

    2.class = Finisher_SubmittedOK
    2.config {
      returns = 1
    }
    
    # Copies files from the initial upload folder ("uploads/formhandler/") to the specified folder.
    3.class= Finisher_StoreUploadedFiles
    3.config {
      finishedUploadFolder = {$formhandlerTextuell.storageFolder}
    }
  }
}
