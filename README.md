######################################################################################

Original Code from the VineHelper Extension

Copyright (c) 2023 Francois Mazerolle

Original Script: https://github.com/FMaz008/VineHelper

Special thanks to the original creator of the script.

I simply made sure that it was available via TAMPERMONKEY

######################################################################################

## Install Script: https://raw.githubusercontent.com/Christof121/VineFetchFix/main/main.user.js

Quick test: after installing the userscript in Tampermonkey, open a Vine page (for example https://www.amazon.de/vine/) and paste the message listener below into the page console to observe events emitted by the injected script:

```js
window.addEventListener('message', e => {
	if (e.source !== window) return;
	console.log('[vine-msg]', e.data.type, e.data.data || e.data.text);
});
```


## Changelog:

#### 1.2
* Removed accidental injection/fence corruption in fetchfix.js
* Hardened JSON parsing and made response handling resilient to malformed responses
* Fixed console messages and prevented implicit global variables
* Updated README with testing notes and added extra @match coverage in header


#### 1.1
* Moved code to separate file to import inside other Tampermonkey scripts using // @require

#### 1.0
* Initial commit
