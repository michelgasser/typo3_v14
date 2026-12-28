function FlipText(layName, finalText) {
  //**data**//
  this.layName = layName;
  // Text to be display
  this.finalText = finalText;
  // if should run accross number or not
  //this.onlyText = false;
  this.onlyText = true;
  // if should run accross upper AND lower case
  this.lowerUpper = true;
  this.changed = true;
  // current text
  this.curText = '';
  // current char array
  this.charArray = new Array();
  // the process running, so that it can be stopped
  this.process = 0;
  
  // method def
  this.initIt = initIt;
  this.flipIt = flipIt;
  this.flipChars = flipChars;
  this.loadCurText = loadCurText;
  
  
  function initIt() {
    var finalLength = (this.finalText).length;
    for (i = 0; i < finalLength; i++) {
      if (this.onlyText) {
        this.charArray[i] = 'A';
      }
      else {
        this.charArray[i] = '#';
      }
      //document.write(String.fromCharCode(this.charArray[i]));
    }
    this.loadCurText();
    
    setTextOfLayer(this.layName, "", this.curText);
  }
  
  
  function flipIt() {
    this.flipChars();
    this.loadCurText();
    //setTextOfLayer(this.layName, "", this.curText);
    
    if (this.curText == this.finalText) {
      window.clearInterval(this.process);
    }
    
    while (this.curText.indexOf(' ') > -1) {
      this.curText = this.curText.replace(' ' , '&nbsp;');
    }
    
    setTextOfLayer(this.layName, "", this.curText);
  }
  
  
  function flipChars() {
    this.changed = false;
    for (i = 0; i < this.finalText.length; i++) {
      if (this.charArray[i] != this.finalText.charAt(i)) {
        if ((!this.lowerUpper) && (this.charArray[i] == 'Z')) {
          this.charArray[i] = ' ';
        }
        else if ((this.lowerUpper) && (this.charArray[i] == 'z')) {
          this.charArray[i] = ' ';
        }
        else {
          var aCode = this.charArray[i].charCodeAt(0) + 1;
          this.charArray[i] = String.fromCharCode(aCode);
          if ((this.charArray[i] == '&') || (this.charArray[i] == '<') || (this.charArray[i] == '%')) {
            var aCode = this.charArray[i].charCodeAt(0) + 1;
            this.charArray[i] = String.fromCharCode(aCode);
          }
          if (this.charArray[i] == ' ') {
            var aCode = this.charArray[i].charCodeAt(0) + 1;
            this.charArray[i] = String.fromCharCode(aCode);
          }
        }
        this.changed = true;
      }
    }
  }
  
  
  function loadCurText() {
    this.curText = "";
    for (i = 0; i < this.finalText.length; i++) {
      this.curText = this.curText + this.charArray[i];
    }
  }
}

// Global variables to detect browser capabilities to manage elements
var use_gebi = false, use_css = false, use_layers = false;
  
// Find browser capabilities
// This function is called on load of index.php, and results will
// be used throughout all site
function checkBrowser() {
  if (document.getElementById) {
    // Safari
    window.top.use_gebi = true;
  }
  else if (document.all) {
    window.top.use_css = true;
  }
  else if (document.layers) {
    window.top.use_layers = true;
  }
}
  
function getEl(n, d) {
  var p,i,x;  if(!d) d=document; if((p=n.indexOf("?"))>0&&parent.frames.length) {
    d=parent.frames[n.substring(p+1)].document; n=n.substring(0,p);
  }
  if(!(x=d[n])&&d.all) x=d.all[n]; for (i=0;!x&&i<d.forms.length;i++) x=d.forms[i][n];
    for(i=0;!x&&d.layers&&i<d.layers.length;i++) x = getEl(n,d.layers[i].document);
  if(!x && document.getElementById) x=document.getElementById(n); return x;
}
  
function setTextOfLayer(objName,x,newText) {
  if ((obj=getEl(objName))!=null) with (obj)
    if (document.layers) {document.write(unescape(newText)); document.close();}
    else innerHTML = unescape(newText);  
}
  
var ft = new Array();
function displayText(layName, finalText) {
  ft[layName] = new FlipText(layName, finalText);
  ft[layName].initIt();
  ft[layName].process = window.setInterval('ft["' + layName + '"].flipIt()', 50);
}