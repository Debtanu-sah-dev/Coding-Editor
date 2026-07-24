let text = "<div></div>"
let candrop = false
let afields = document.querySelector("#allfields")

function drag() {
    var
        lines = editor.getSession().doc.getAllLines(),
        range = editor.getSelectionRange(),
        i, n1, n2,
        selectionStart = 0,
        selectionEnd = 0;

    for (i = 0, n1 = lines.length, n2 = range.end.row; i < n1 && i <= n2; ++i) {
        // Selection Start
        if (i === range.start.row) {
            selectionStart += range.start.column;
        } else {
            selectionStart += lines[i].length + 1;
        }

        // Selection End
        if (i === range.end.row) {
            selectionEnd += range.end.column;
        } else {
            selectionEnd += lines[i].length + 1;
        }
    }

    result = {
        selectionStart: selectionStart,
        selectionEnd: selectionEnd
    };
    if (candrop == true) {
        editor.setValue(editor.getValue().substr(0, result.selectionStart) + text + editor.getValue().substr(result.selectionEnd, editor.getValue().length))
        editor.focus()
        var n = editor.getSession().getValue().split("\n").length - 2;
        editor.gotoLine(n);
    }

    console.log(result)
    candrop = false
}

function drager(str) {
    text = str
}
let snippetsdroplet = [{
        label: `Boilerplate <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Pro 6.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2022 Fonticons, Inc. --><path d="M0 32l34.9 395.8L191.5 480l157.6-52.2L384 32H0zm308.2 127.9H124.4l4.1 49.4h175.6l-13.6 148.4-97.9 27v.3h-1.1l-98.7-27.3-6-75.8h47.7L138 320l53.5 14.5 53.7-14.5 6-62.2H84.3L71.5 112.2h241.1l-4.4 47.7z"/></svg>`,
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="description">
    <meta name="author" content="author">
    <title>Document</title>
    <style type="text/css">

    </style>
</head>
<body>
    <sc${"ript"} type="text/javascript">

    </sc${"ript"}>
</body>
</html>`,
        color: "HTML"
    },
    {
        label: `React <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Pro 6.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2022 Fonticons, Inc. --><path d="M418.2 177.2c-5.4-1.8-10.8-3.5-16.2-5.1.9-3.7 1.7-7.4 2.5-11.1 12.3-59.6 4.2-107.5-23.1-123.3-26.3-15.1-69.2.6-112.6 38.4-4.3 3.7-8.5 7.6-12.5 11.5-2.7-2.6-5.5-5.2-8.3-7.7-45.5-40.4-91.1-57.4-118.4-41.5-26.2 15.2-34 60.3-23 116.7 1.1 5.6 2.3 11.1 3.7 16.7-6.4 1.8-12.7 3.8-18.6 5.9C38.3 196.2 0 225.4 0 255.6c0 31.2 40.8 62.5 96.3 81.5 4.5 1.5 9 3 13.6 4.3-1.5 6-2.8 11.9-4 18-10.5 55.5-2.3 99.5 23.9 114.6 27 15.6 72.4-.4 116.6-39.1 3.5-3.1 7-6.3 10.5-9.7 4.4 4.3 9 8.4 13.6 12.4 42.8 36.8 85.1 51.7 111.2 36.6 27-15.6 35.8-62.9 24.4-120.5-.9-4.4-1.9-8.9-3-13.5 3.2-.9 6.3-1.9 9.4-2.9 57.7-19.1 99.5-50 99.5-81.7 0-30.3-39.4-59.7-93.8-78.4zM282.9 92.3c37.2-32.4 71.9-45.1 87.7-36 16.9 9.7 23.4 48.9 12.8 100.4-.7 3.4-1.4 6.7-2.3 10-22.2-5-44.7-8.6-67.3-10.6-13-18.6-27.2-36.4-42.6-53.1 3.9-3.7 7.7-7.2 11.7-10.7zM167.2 307.5c5.1 8.7 10.3 17.4 15.8 25.9-15.6-1.7-31.1-4.2-46.4-7.5 4.4-14.4 9.9-29.3 16.3-44.5 4.6 8.8 9.3 17.5 14.3 26.1zm-30.3-120.3c14.4-3.2 29.7-5.8 45.6-7.8-5.3 8.3-10.5 16.8-15.4 25.4-4.9 8.5-9.7 17.2-14.2 26-6.3-14.9-11.6-29.5-16-43.6zm27.4 68.9c6.6-13.8 13.8-27.3 21.4-40.6s15.8-26.2 24.4-38.9c15-1.1 30.3-1.7 45.9-1.7s31 .6 45.9 1.7c8.5 12.6 16.6 25.5 24.3 38.7s14.9 26.7 21.7 40.4c-6.7 13.8-13.9 27.4-21.6 40.8-7.6 13.3-15.7 26.2-24.2 39-14.9 1.1-30.4 1.6-46.1 1.6s-30.9-.5-45.6-1.4c-8.7-12.7-16.9-25.7-24.6-39s-14.8-26.8-21.5-40.6zm180.6 51.2c5.1-8.8 9.9-17.7 14.6-26.7 6.4 14.5 12 29.2 16.9 44.3-15.5 3.5-31.2 6.2-47 8 5.4-8.4 10.5-17 15.5-25.6zm14.4-76.5c-4.7-8.8-9.5-17.6-14.5-26.2-4.9-8.5-10-16.9-15.3-25.2 16.1 2 31.5 4.7 45.9 8-4.6 14.8-10 29.2-16.1 43.4zM256.2 118.3c10.5 11.4 20.4 23.4 29.6 35.8-19.8-.9-39.7-.9-59.5 0 9.8-12.9 19.9-24.9 29.9-35.8zM140.2 57c16.8-9.8 54.1 4.2 93.4 39 2.5 2.2 5 4.6 7.6 7-15.5 16.7-29.8 34.5-42.9 53.1-22.6 2-45 5.5-67.2 10.4-1.3-5.1-2.4-10.3-3.5-15.5-9.4-48.4-3.2-84.9 12.6-94zm-24.5 263.6c-4.2-1.2-8.3-2.5-12.4-3.9-21.3-6.7-45.5-17.3-63-31.2-10.1-7-16.9-17.8-18.8-29.9 0-18.3 31.6-41.7 77.2-57.6 5.7-2 11.5-3.8 17.3-5.5 6.8 21.7 15 43 24.5 63.6-9.6 20.9-17.9 42.5-24.8 64.5zm116.6 98c-16.5 15.1-35.6 27.1-56.4 35.3-11.1 5.3-23.9 5.8-35.3 1.3-15.9-9.2-22.5-44.5-13.5-92 1.1-5.6 2.3-11.2 3.7-16.7 22.4 4.8 45 8.1 67.9 9.8 13.2 18.7 27.7 36.6 43.2 53.4-3.2 3.1-6.4 6.1-9.6 8.9zm24.5-24.3c-10.2-11-20.4-23.2-30.3-36.3 9.6.4 19.5.6 29.5.6 10.3 0 20.4-.2 30.4-.7-9.2 12.7-19.1 24.8-29.6 36.4zm130.7 30c-.9 12.2-6.9 23.6-16.5 31.3-15.9 9.2-49.8-2.8-86.4-34.2-4.2-3.6-8.4-7.5-12.7-11.5 15.3-16.9 29.4-34.8 42.2-53.6 22.9-1.9 45.7-5.4 68.2-10.5 1 4.1 1.9 8.2 2.7 12.2 4.9 21.6 5.7 44.1 2.5 66.3zm18.2-107.5c-2.8.9-5.6 1.8-8.5 2.6-7-21.8-15.6-43.1-25.5-63.8 9.6-20.4 17.7-41.4 24.5-62.9 5.2 1.5 10.2 3.1 15 4.7 46.6 16 79.3 39.8 79.3 58 0 19.6-34.9 44.9-84.8 61.4zm-149.7-15c25.3 0 45.8-20.5 45.8-45.8s-20.5-45.8-45.8-45.8c-25.3 0-45.8 20.5-45.8 45.8s20.5 45.8 45.8 45.8z"/></svg>`,
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="description">
    <meta name="author" content="author">
    <title>Document</title>
    <style type="text/css">

    </style>
</head>
<body>
    <div id="root">
      
    </div>
    <script crossorigin src="https://unpkg.com/react@17/umd/react.development.js"></sc${"ript"}>
    <script crossorigin src="https://unpkg.com/react-dom@17/umd/react-dom.development.js"></sc${"ript"}>
    <script src="https://unpkg.com/babel-standalone@6/babel.min.js"></sc${"ript"}>
    <script type="text/babel">
    const App = () => {
        return <p>Hello World</p>
    };

    ReactDOM.render(
        <div>
            <App />
        </div>,
        document.getElementById("root")
    );
    </sc${"ript"}>
    <script type="text/javascript">

    </sc${"ript"}>
</body>
</html>`,
        color: "HTML"
    },
    {
        label: `Vue <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Pro 6.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2022 Fonticons, Inc. --><path d="M356.9 64.3H280l-56 88.6-48-88.6H0L224 448 448 64.3h-91.1zm-301.2 32h53.8L224 294.5 338.4 96.3h53.8L224 384.5 55.7 96.3z"/></svg>`,
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="description">
    <meta name="author" content="author">
    <title>Document</title>
    <style type="text/css">

    </style>
</head>
<body>
    <div id="app">
        {{ message }}
    </div>
    <script src="https://cdn.jsdelivr.net/npm/vue@2/dist/vue.js"></sc${"ript"}>
    <script type="text/javascript">
    const App = new Vue({
        el: "#app",
        data: {
            message: "Hello World"
        }
    })
    </sc${"ript"}>
</body>
</html>`,
        color: "HTML"
    },
    {
        label: `Angular <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Pro 6.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2022 Fonticons, Inc. --><path d="M185.7 268.1h76.2l-38.1-91.6-38.1 91.6zM223.8 32L16 106.4l31.8 275.7 176 97.9 176-97.9 31.8-275.7zM354 373.8h-48.6l-26.2-65.4H168.6l-26.2 65.4H93.7L223.8 81.5z"/></svg>`,
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="description">
    <meta name="author" content="author">
    <title>Document</title>
    <style type="text/css">

    </style>
</head>
<body>
    <div ng-app="App">
        <div ng-controller="Controller">
            {{ message }}
        </div>
    </div>
    <script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.8.2/angular.min.js"></script>
    <script type="text/javascript">
    var App = angular.module("App", []).controller("Controller", Prompt);
    
    function Prompt($scope) {
        $scope.message = "Hello World";
    }
    </script>
</body>
</html>`,
        color: "HTML"
    },
    {
        label: "Navbar ○",
        code: `<nav>
    <div>
        <h1>Logo</h1>
    </div>
    <ul>
        <li><a>Home</a></li>
        <li><a>About us</a></li>
        <li><a>Services</a></li>
        <li><a>Contact us</a></li>
    </ul>
</nav>`,
        color: "HTML"
    },
    {
        label: "Footer ○",
        code: `<footer>
    All right reserved &copy;
</footer>`,
        color: "HTML"
    },
    {
        label: "Contact form ○",
        code: `<form>
    <label for="email">Email:</label>
    <br>
    <input type="email" placeholder="email" id="email" />
    <br>
    <label for="description">Description:</label>
    <br>
    <textarea id="description" placeholder="Description"></textarea>
    <br>
    <button type="submit">Contact</button>
</form>`,
        color: "HTML"
    },
    {
        label: "Comment",
        code: `<!--Comment-->`,
        color: "HTML"
    },
    {
        label: "Doctype",
        code: `<!DOCTYPE html>`,
        color: "HTML"
    },
    {
        label: "Anchor tag",
        code: `<a></a>`,
        color: "HTML"
    },
    {
        label: "Abbr tag",
        code: `<abbr></abbr>`,
        color: "HTML"
    },
    {
        label: "Address tag",
        code: `<address></address>`,
        color: "HTML"
    },
    {
        label: "Area tag",
        code: `<area />`,
        color: "HTML"
    },
    {
        label: "Arcticle tag",
        code: `<article></article>`,
        color: "HTML"
    },
    {
        label: "Aside tag",
        code: `<aside></aside>`,
        color: "HTML"
    },
    {
        label: "Audio tag",
        code: `<audio></audio>`,
        color: "HTML"
    },
    {
        label: "B tag",
        code: `<b></b>`,
        color: "HTML"
    },
    {
        label: "Base tag",
        code: `<base />`,
        color: "HTML"
    },
    {
        label: "Bb tag",
        code: `<bb></bb>`,
        color: "HTML"
    },
    {
        label: "Bdo tag",
        code: `<bdo></bdo>`,
        color: "HTML"
    },
    {
        label: "Bdo tag",
        code: `<bdo></bdo>`,
        color: "HTML"
    },
    {
        label: "Blockquote tag",
        code: `<blockquote></blockquote>`,
        color: "HTML"
    },
    {
        label: "Body tag",
        code: `<body></body>`,
        color: "HTML"
    },
    {
        label: "Br tag",
        code: `<br />`,
        color: "HTML"
    },
    {
        label: "Button tag",
        code: `<button></button>`,
        color: "HTML"
    },
    {
        label: "Canvas tag",
        code: `<canvas></canvas>`,
        color: "HTML"
    },
    {
        label: "Caption tag",
        code: `<caption></caption>`,
        color: "HTML"
    },
    {
        label: "Cite tag",
        code: `<cite></cite>`,
        color: "HTML"
    },
    {
        label: "Code tag",
        code: `<code></code>`,
        color: "HTML"
    },
    {
        label: "Col tag",
        code: `<col />`,
        color: "HTML"
    },
    {
        label: "Colgroup tag",
        code: `<colgroup></colgroup>`,
        color: "HTML"
    },
    {
        label: "Datagrid tag",
        code: `<datagrid></datagrid>`,
        color: "HTML"
    },
    {
        label: "Datalist tag",
        code: `<datalist></datalist>`,
        color: "HTML"
    },
    {
        label: "Dd tag",
        code: `<dd></dd>`,
        color: "HTML"
    },
    {
        label: "Del tag",
        code: `<del></del>`,
        color: "HTML"
    },
    {
        label: "Details tag",
        code: `<details></details>`,
        color: "HTML"
    },
    {
        label: "Dfn tag",
        code: `<dfn></dfn>`,
        color: "HTML"
    },
    {
        label: "Dialog tag",
        code: `<dialog></dialog>`,
        color: "HTML"
    },
    {
        label: "Div tag",
        code: `<div></div>`,
        color: "HTML"
    },
    {
        label: "Dl tag",
        code: `<dl></dl>`,
        color: "HTML"
    },
    {
        label: "Dt tag",
        code: `<dt></dt>`,
        color: "HTML"
    },
    {
        label: "Em tag",
        code: `<em></em>`,
        color: "HTML"
    },
    {
        label: "Embed tag",
        code: `<embed />`,
        color: "HTML"
    },
    {
        label: "Eventsource tag",
        code: `<eventsource></eventsource>`,
        color: "HTML"
    },
    {
        label: "Eventsource tag",
        code: `<eventsource></eventsource>`,
        color: "HTML"
    },
    {
        label: "Fieldset tag",
        code: `<fieldset></fieldset>`,
        color: "HTML"
    },
    {
        label: "Figcaption tag",
        code: `<figcaption></figcaption>`,
        color: "HTML"
    },
    {
        label: "Figure tag",
        code: `<figure></figure>`,
        color: "HTML"
    },
    {
        label: "Footer tag",
        code: `<footer></footer>`,
        color: "HTML"
    },
    {
        label: "Form tag",
        code: `<form></form>`,
        color: "HTML"
    },
    {
        label: "H1 tag",
        code: `<h1></h1>`,
        color: "HTML"
    },
    {
        label: "H2 tag",
        code: `<h2></h2>`,
        color: "HTML"
    },
    {
        label: "H3 tag",
        code: `<h3></h3>`,
        color: "HTML"
    },
    {
        label: "H4 tag",
        code: `<h4></h4>`,
        color: "HTML"
    },
    {
        label: "H5 tag",
        code: `<h5></h5>`,
        color: "HTML"
    },
    {
        label: "H6 tag",
        code: `<h6></h6>`,
        color: "HTML"
    },
    {
        label: "Head tag",
        code: `<head></head>`,
        color: "HTML"
    },
    {
        label: "Header tag",
        code: `<header></header>`,
        color: "HTML"
    },
    {
        label: "Hgroup tag",
        code: `<hgroup></hgroup>`,
        color: "HTML"
    },
    {
        label: "Hr tag",
        code: `<hr />`,
        color: "HTML"
    },
    {
        label: "Html tag",
        code: `<html></html>`,
        color: "HTML"
    },
    {
        label: "I tag",
        code: `<i></i>`,
        color: "HTML"
    },
    {
        label: "Iframe tag",
        code: `<iframe></iframe>`,
        color: "HTML"
    },
    {
        label: "Img tag",
        code: `<img />`,
        color: "HTML"
    },
    {
        label: "Input tag",
        code: `<input />`,
        color: "HTML"
    },
    {
        label: "Ins tag",
        code: `<ins></ins>`,
        color: "HTML"
    },
    {
        label: "kbd tag",
        code: `<kbd></kbd>`,
        color: "HTML"
    },
    {
        label: "Label tag",
        code: `<label></label>`,
        color: "HTML"
    },
    {
        label: "Lengend tag",
        code: `<legend></legend>`,
        color: "HTML"
    },
    {
        label: "Li tag",
        code: `<li></li>`,
        color: "HTML"
    },
    {
        label: "Link tag",
        code: `<link />`,
        color: "HTML"
    },
    {
        label: "Map tag",
        code: `<map></map>`,
        color: "HTML"
    },
    {
        label: "Mark tag",
        code: `<mark></mark>`,
        color: "HTML"
    },
    {
        label: "Menu tag",
        code: `<menu></menu>`,
        color: "HTML"
    },
    {
        label: "Meta tag",
        code: `<meta />`,
        color: "HTML"
    },
    {
        label: "Meter tag",
        code: `<meter></meter>`,
        color: "HTML"
    },
    {
        label: "Nav tag",
        code: `<nav></nav>`,
        color: "HTML"
    },
    {
        label: "Noscript tag",
        code: `<noscript></noscript>`,
        color: "HTML"
    },
    {
        label: "Object tag",
        code: `<object></object>`,
        color: "HTML"
    },
    {
        label: "Output tag",
        code: `<output></output>`,
        color: "HTML"
    },
    {
        label: "P tag",
        code: `<p></p>`,
        color: "HTML"
    },
    {
        label: "Param tag",
        code: `<param />`,
        color: "HTML"
    },
    {
        label: "Pre tag",
        code: `<pre></pre>`,
        color: "HTML"
    },
    {
        label: "Progress tag",
        code: `<progress></progress>`,
        color: "HTML"
    },
    {
        label: "Q tag",
        code: `<q></q>`,
        color: "HTML"
    },
    {
        label: "Rp tag",
        code: `<rp></rp>`,
        color: "HTML"
    },
    {
        label: "Rt tag",
        code: `<rt></rt>`,
        color: "HTML"
    },
    {
        label: "Ruby tag",
        code: `<ruby></ruby>`,
        color: "HTML"
    },
    {
        label: "S tag",
        code: `<s></s>`,
        color: "HTML"
    },
    {
        label: "Samp tag",
        code: `<samp></samp>`,
        color: "HTML"
    },
    {
        label: "Script tag",
        code: `<sc${"ript"}></sc${"ript"}>`,
        color: "HTML"
    },
    {
        label: "Section tag",
        code: `<section></section>>`,
        color: "HTML"
    },
    {
        label: "Select tag",
        code: `<select></select>`,
        color: "HTML"
    },
    {
        label: "Small tag",
        code: `<small></small>`,
        color: "HTML"
    },
    {
        label: "Source tag",
        code: `<source />`,
        color: "HTML"
    },
    {
        label: "Span tag",
        code: `<span></span>`,
        color: "HTML"
    },
    {
        label: "Strong tag",
        code: `<strong></strong>`,
        color: "HTML"
    },
    {
        label: "Style tag",
        code: `<style></style>`,
        color: "HTML"
    },
    {
        label: "Sub tag",
        code: `<sub></sub>`,
        color: "HTML"
    },
    {
        label: "Sup tag",
        code: `<sup></sup>`,
        color: "HTML"
    },
    {
        label: "Table tag",
        code: `<table></table>`,
        color: "HTML"
    },
    {
        label: "Tbody tag",
        code: `<tbody></tbody>`,
        color: "HTML"
    },
    {
        label: "Td tag",
        code: `<td></td>`,
        color: "HTML"
    },
    {
        label: "Textarea tag",
        code: `<textarea></textarea>`,
        color: "HTML"
    },
    {
        label: "Tfoot tag",
        code: `<tfoot></tfoot>`,
        color: "HTML"
    },
    {
        label: "Th tag",
        code: `<th></th>`,
        color: "HTML"
    },
    {
        label: "Thead tag",
        code: `<thead></thead>`,
        color: "HTML"
    },
    {
        label: "Time tag",
        code: `<time></time>`,
        color: "HTML"
    },
    {
        label: "Title tag",
        code: `<title>Document</title>`,
        color: "HTML"
    },
    {
        label: "Tr tag",
        code: `<tr></tr>`,
        color: "HTML"
    },
    {
        label: "Track tag",
        code: `<track></track>`,
        color: "HTML"
    },
    {
        label: "U tag",
        code: `<u></u>`,
        color: "HTML"
    },
    {
        label: "Ul tag",
        code: `<ul></ul>`,
        color: "HTML"
    },
    {
        label: "Var tag",
        code: `<var></var>`,
        color: "HTML"
    },
    {
        label: "Video tag",
        code: `<video></video>`,
        color: "HTML"
    },
    {
        label: "Wbr tag",
        code: `<wbr />`,
        color: "HTML"
    },
    {
        label: "align-content",
        code: "align-content:;",
        color: "css"
    },
    {
        label: "align-items",
        code: "align-items:;",
        color: "css"
    },
    {
        label: "align-self",
        code: "align-self:;",
        color: "css"
    },
    {
        label: "animation",
        code: "animation:;",
        color: "css"
    },
    {
        label: "animation-delay",
        code: "animation-delay:;",
        color: "css"
    },
    {
        label: "animation-direction",
        code: "animation-direction:;",
        color: "css"
    },
    {
        label: "animation-duration",
        code: "animation-duration:;",
        color: "css"
    },
    {
        label: "animation-fill-mode",
        code: "animation-fill-mode:;",
        color: "css"
    },
    {
        label: "animation-iteration-count ",
        code: "animation-iteration-count :;",
        color: "css"
    },
    {
        label: "animation-name",
        code: "animation-name:;",
        color: "css"
    },
    {
        label: "animation-play-state",
        code: "animation-play-state:;",
        color: "css"
    },
    {
        label: "animation-timing-function ",
        code: "animation-timing-function :;",
        color: "css"
    },
    {
        label: "backface-visibility",
        code: "backface-visibility:;",
        color: "css"
    },
    {
        label: "background",
        code: "background:;",
        color: "css"
    },
    {
        label: "background-attachment",
        code: "background-attachment:;",
        color: "css"
    },
    {
        label: "background-clip",
        code: "background-clip:;",
        color: "css"
    },
    {
        label: "background-color",
        code: "background-color:;",
        color: "css"
    },
    {
        label: "background-image",
        code: "background-image:;",
        color: "css"
    },
    {
        label: "background-origin",
        code: "background-origin:;",
        color: "css"
    },
    {
        label: "background-position",
        code: "background-position:;",
        color: "css"
    },
    {
        label: "background-repeat",
        code: "background-repeat:;",
        color: "css"
    },
    {
        label: "background-size",
        code: "background-size:;",
        color: "css"
    },
    {
        label: "border",
        code: "border:;",
        color: "css"
    },
    {
        label: "border-bottom",
        code: "border-bottom:;",
        color: "css"
    },
    {
        label: "border-bottom-color",
        code: "border-bottom-color:;",
        color: "css"
    },
    {
        label: "border-bottom-left-radius ",
        code: "border-bottom-left-radius :;",
        color: "css"
    },
    {
        label: "border-bottom-right-radius ",
        code: "border-bottom-right-radius :;",
        color: "css"
    },
    {
        label: "border-bottom-style",
        code: "border-bottom-style:;",
        color: "css"
    },
    {
        label: "border-bottom-width",
        code: "border-bottom-width:;",
        color: "css"
    },
    {
        label: "border-collapse",
        code: "border-collapse:;",
        color: "css"
    },
    {
        label: "border-color",
        code: "border-color:;",
        color: "css"
    },
    {
        label: "border-image",
        code: "border-image:;",
        color: "css"
    },
    {
        label: "border-image-outset",
        code: "border-image-outset:;",
        color: "css"
    },
    {
        label: "border-image-repeat",
        code: "border-image-repeat:;",
        color: "css"
    },
    {
        label: "border-image-slice",
        code: "border-image-slice:;",
        color: "css"
    },
    {
        label: "border-image-source",
        code: "border-image-source:;",
        color: "css"
    },
    {
        label: "border-image-width",
        code: "border-image-width:;",
        color: "css"
    },
    {
        label: "border-left",
        code: "border-left:;",
        color: "css"
    },
    {
        label: "border-left-color",
        code: "border-left-color:;",
        color: "css"
    },
    {
        label: "border-left-style",
        code: "border-left-style:;",
        color: "css"
    },
    {
        label: "border-left-width",
        code: "border-left-width:;",
        color: "css"
    },
    {
        label: "border-radius",
        code: "border-radius:;",
        color: "css"
    },
    {
        label: "border-right",
        code: "border-right:;",
        color: "css"
    },
    {
        label: "border-right-color",
        code: "border-right-color:;",
        color: "css"
    },
    {
        label: "border-right-style",
        code: "border-right-style:;",
        color: "css"
    },
    {
        label: "border-right-width",
        code: "border-right-width:;",
        color: "css"
    },
    {
        label: "border-spacing",
        code: "border-spacing:;",
        color: "css"
    },
    {
        label: "border-style",
        code: "border-style:;",
        color: "css"
    },
    {
        label: "border-top",
        code: "border-top:;",
        color: "css"
    },
    {
        label: "border-top-color",
        code: "border-top-color:;",
        color: "css"
    },
    {
        label: "border-top-left-radius",
        code: "border-top-left-radius:;",
        color: "css"
    },
    {
        label: "border-top-right-radius",
        code: "border-top-right-radius:;",
        color: "css"
    },
    {
        label: "border-top-style",
        code: "border-top-style:;",
        color: "css"
    },
    {
        label: "border-top-width",
        code: "border-top-width:;",
        color: "css"
    },
    {
        label: "border-width",
        code: "border-width:;",
        color: "css"
    },
    {
        label: "bottom",
        code: "bottom:;",
        color: "css"
    },
    {
        label: "box-shadow",
        code: "box-shadow:;",
        color: "css"
    },
    {
        label: "box-sizing",
        code: "box-sizing:;",
        color: "css"
    },
    {
        label: "caption-side",
        code: "caption-side:;",
        color: "css"
    },
    {
        label: "clear",
        code: "clear:;",
        color: "css"
    },
    {
        label: "clip",
        code: "clip:;",
        color: "css"
    },
    {
        label: "color",
        code: "color:;",
        color: "css"
    },
    {
        label: "column-count",
        code: "column-count:;",
        color: "css"
    },
    {
        label: "column-fill",
        code: "column-fill:;",
        color: "css"
    },
    {
        label: "column-gap",
        code: "column-gap:;",
        color: "css"
    },
    {
        label: "column-rule",
        code: "column-rule:;",
        color: "css"
    },
    {
        label: "column-rule-color",
        code: "column-rule-color:;",
        color: "css"
    },
    {
        label: "column-rule-style",
        code: "column-rule-style:;",
        color: "css"
    },
    {
        label: "column-rule-width",
        code: "column-rule-width:;",
        color: "css"
    },
    {
        label: "column-span",
        code: "column-span:;",
        color: "css"
    },
    {
        label: "column-width",
        code: "column-width:;",
        color: "css"
    },
    {
        label: "columns",
        code: "columns:;",
        color: "css"
    },
    {
        label: "content",
        code: "content:;",
        color: "css"
    },
    {
        label: "counter-increment",
        code: "counter-increment:;",
        color: "css"
    },
    {
        label: "counter-reset",
        code: "counter-reset:;",
        color: "css"
    },
    {
        label: "cursor",
        code: "cursor:;",
        color: "css"
    },
    {
        label: "direction",
        code: "direction:;",
        color: "css"
    },
    {
        label: "display",
        code: "display:;",
        color: "css"
    },
    {
        label: "empty-cells",
        code: "empty-cells:;",
        color: "css"
    },
    {
        label: "flex",
        code: "flex:;",
        color: "css"
    },
    {
        label: "flex-basis",
        code: "flex-basis:;",
        color: "css"
    },
    {
        label: "flex-direction",
        code: "flex-direction:;",
        color: "css"
    },
    {
        label: "flex-flow",
        code: "flex-flow:;",
        color: "css"
    },
    {
        label: "flex-grow",
        code: "flex-grow:;",
        color: "css"
    },
    {
        label: "flex-shrink",
        code: "flex-shrink:;",
        color: "css"
    },
    {
        label: "flex-wrap",
        code: "flex-wrap:;",
        color: "css"
    },
    {
        label: "float",
        code: "float:;",
        color: "css"
    },
    {
        label: "font",
        code: "font:;",
        color: "css"
    },
    {
        label: "font-family",
        code: "font-family:;",
        color: "css"
    },
    {
        label: "font-size",
        code: "font-size:;",
        color: "css"
    },
    {
        label: "font-size-adjust",
        code: "font-size-adjust:;",
        color: "css"
    },
    {
        label: "font-stretch",
        code: "font-stretch:;",
        color: "css"
    },
    {
        label: "font-style",
        code: "font-style:;",
        color: "css"
    },
    {
        label: "font-variant",
        code: "font-variant:;",
        color: "css"
    },
    {
        label: "font-weight",
        code: "font-weight:;",
        color: "css"
    },
    {
        label: "height",
        code: "height:;",
        color: "css"
    },
    {
        label: "justify-content",
        code: "justify-content:;",
        color: "css"
    },
    {
        label: "left",
        code: "left:;",
        color: "css"
    },
    {
        label: "letter-spacing",
        code: "letter-spacing:;",
        color: "css"
    },
    {
        label: "line-height",
        code: "line-height:;",
        color: "css"
    },
    {
        label: "list-style",
        code: "list-style:;",
        color: "css"
    },
    {
        label: "list-style-image",
        code: "list-style-image:;",
        color: "css"
    },
    {
        label: "list-style-position",
        code: "list-style-position:;",
        color: "css"
    },
    {
        label: "list-style-type",
        code: "list-style-type:;",
        color: "css"
    },
    {
        label: "margin",
        code: "margin:;",
        color: "css"
    },
    {
        label: "margin-bottom",
        code: "margin-bottom:;",
        color: "css"
    },
    {
        label: "margin-left",
        code: "margin-left:;",
        color: "css"
    },
    {
        label: "margin-right",
        code: "margin-right:;",
        color: "css"
    },
    {
        label: "margin-top",
        code: "margin-top:;",
        color: "css"
    },
    {
        label: "max-height",
        code: "max-height:;",
        color: "css"
    },
    {
        label: "max-width",
        code: "max-width:;",
        color: "css"
    },
    {
        label: "min-height",
        code: "min-height:;",
        color: "css"
    },
    {
        label: "min-width",
        code: "min-width:;",
        color: "css"
    },
    {
        label: "opacity",
        code: "opacity:;",
        color: "css"
    },
    {
        label: "order",
        code: "order:;",
        color: "css"
    },
    {
        label: "outline",
        code: "outline:;",
        color: "css"
    },
    {
        label: "outline-color",
        code: "outline-color:;",
        color: "css"
    },
    {
        label: "outline-offset",
        code: "outline-offset:;",
        color: "css"
    },
    {
        label: "outline-style",
        code: "outline-style:;",
        color: "css"
    },
    {
        label: "outline-width",
        code: "outline-width:;",
        color: "css"
    },
    {
        label: "overflow",
        code: "overflow:;",
        color: "css"
    },
    {
        label: "overflow-x",
        code: "overflow-x:;",
        color: "css"
    },
    {
        label: "overflow-y",
        code: "overflow-y:;",
        color: "css"
    },
    {
        label: "padding",
        code: "padding:;",
        color: "css"
    },
    {
        label: "padding-bottom",
        code: "padding-bottom:;",
        color: "css"
    },
    {
        label: "padding-left",
        code: "padding-left:;",
        color: "css"
    },
    {
        label: "padding-right",
        code: "padding-right:;",
        color: "css"
    },
    {
        label: "padding-top",
        code: "padding-top:;",
        color: "css"
    },
    {
        label: "page-break-after",
        code: "page-break-after:;",
        color: "css"
    },
    {
        label: "page-break-before",
        code: "page-break-before:;",
        color: "css"
    },
    {
        label: "page-break-inside",
        code: "page-break-inside:;",
        color: "css"
    },
    {
        label: "perspective",
        code: "perspective:;",
        color: "css"
    },
    {
        label: "perspective-origin",
        code: "perspective-origin:;",
        color: "css"
    },
    {
        label: "position",
        code: "position:;",
        color: "css"
    },
    {
        label: "quotes",
        code: "quotes:;",
        color: "css"
    },
    {
        label: "resize",
        code: "resize:;",
        color: "css"
    },
    {
        label: "right",
        code: "right:;",
        color: "css"
    },
    {
        label: "tab-size",
        code: "tab-size:;",
        color: "css"
    },
    {
        label: "table-layout",
        code: "table-layout:;",
        color: "css"
    },
    {
        label: "text-align",
        code: "text-align:;",
        color: "css"
    },
    {
        label: "text-align-last",
        code: "text-align-last:;",
        color: "css"
    },
    {
        label: "text-decoration",
        code: "text-decoration:;",
        color: "css"
    },
    {
        label: "text-decoration-color",
        code: "text-decoration-color:;",
        color: "css"
    },
    {
        label: "text-decoration-line",
        code: "text-decoration-line:;",
        color: "css"
    },
    {
        label: "text-decoration-style",
        code: "text-decoration-style:;",
        color: "css"
    },
    {
        label: "text-indent",
        code: "text-indent:;",
        color: "css"
    },
    {
        label: "text-justify",
        code: "text-justify:;",
        color: "css"
    },
    {
        label: "text-overflow",
        code: "text-overflow:;",
        color: "css"
    },
    {
        label: "text-shadow",
        code: "text-shadow:;",
        color: "css"
    },
    {
        label: "text-transform",
        code: "text-transform:;",
        color: "css"
    },
    {
        label: "top",
        code: "top:;",
        color: "css"
    },
    {
        label: "transform",
        code: "transform:;",
        color: "css"
    },
    {
        label: "transform-origin",
        code: "transform-origin:;",
        color: "css"
    },
    {
        label: "transform-style",
        code: "transform-style:;",
        color: "css"
    },
    {
        label: "transition",
        code: "transition:;",
        color: "css"
    },
    {
        label: "transition-delay",
        code: "transition-delay:;",
        color: "css"
    },
    {
        label: "transition-duration",
        code: "transition-duration:;",
        color: "css"
    },
    {
        label: "transition-property",
        code: "transition-property:;",
        color: "css"
    },
    {
        label: "transition-timing-function",
        code: "transition-timing-function:;",
        color: "css"
    },
    {
        label: "vertical-align",
        code: "vertical-align:;",
        color: "css"
    },
    {
        label: "visibility",
        code: "visibility:;",
        color: "css"
    },
    {
        label: "white-space",
        code: "white-space:;",
        color: "css"
    },
    {
        label: "width",
        code: "width:;",
        color: "css"
    },
    {
        label: "word-break",
        code: "word-break:;",
        color: "css"
    },
    {
        label: "word-spacing",
        code: "word-spacing:;",
        color: "css"
    },
    {
        label: "word-wrap",
        code: "word-wrap:;",
        color: "css"
    },
    {
        label: "z-index",
        code: "z-index:;",
        color: "css"
    },
    {
        color: "js",
        label: `addEventListener`,
        code: `document.querySelector("#").addEventListener("click", (e) => {
	console.log(e.target.id + " is clicked")
});`
    }, {
        color: "js",
        label: `querySelector`,
        code: `document.querySelector("#");`
    }, {
        color: "js",
        label: `createElement`,
        code: `document.createElement("#");`
    }, {
        color: "js",
        label: `deleteElement`,
        code: `document.querySelector("#").remove();`
    }, {
        color: "js",
        label: `showElement`,
        code: `document.querySelector("#").style.display = "block";`
    }, {
        color: "js",
        label: `hideElement`,
        code: `document.querySelector("#").style.display = "none";`
    }, {
        color: "js",
        label: `Document`,
        code: `document`
    }, {
        color: "js",
        label: `Write`,
        code: `document.write("Hello world");`
    }, {
        color: "js",
        label: `consoleLog`,
        code: `console.log("Hello world");`
    }, {
        color: "js",
        label: `consoleError`,
        code: `console.error("Hello world");`
    },
    {
        color: "js",
        label: `consoleWarn`,
        code: `console.warn("Hello world");`
    },

    {
        color: "js",
        label: `consoleClear`,
        code: `console.clear("Hello world");`
    },

    {
        color: "js",
        label: `consoleTime`,
        code: `console.time("Hello world");`
    },

    {
        color: "js",
        label: `consoleTimeEnd`,
        code: `console.timeEnd("Hello world");`
    },

    {
        color: "js",
        label: `consoleTable`,
        code: `console.table("Hello world");`
    },

    {
        color: "js",
        label: `consoleCount`,
        code: `console.count("Hello world");`
    },

    {
        color: "js",
        label: `consoleGroup`,
        code: `console.group("Hello world");`
    },

    {
        color: "js",
        label: `consoleGroupEnd`,
        code: `console.groupEnd("Hello world");`
    },

    {
        color: "js",
        label: `openUrl`,
        code: `window.location.assign("https://example.com");`
    },

    {
        color: "js",
        label: `getStorage`,
        code: `localstorage.getItem("key");`
    },

    {
        color: "js",
        label: `setStorage`,
        code: `localstorage.setItem("key", "value");`
    },

    {
        color: "js",
        label: `parseJson`,
        code: `JSON.parse("{}"); //takes string returns object`
    },

    {
        color: "js",
        label: `stringifyJson`,
        code: `JSON.stringify({}); //takes object returns string`
    },

    {
        color: "js",
        label: `forLoop`,
        code: `for(i = 0; i < object.length; i++){
	console.log(object[i])
}`
    },

    {
        color: "js",
        label: `forInLoop`,
        code: `for (let i in object) {
    console.log(object[i]);
}`
    },

    {
        color: "js",
        label: `forOfLoop`,
        code: `for (let i of object) {
    console.log(object[i]);
}`
    },

    {
        color: "js",
        label: `forAwaitOfLoop`,
        code: `for await (let i of object) {
    console.log(object[i]);
}`
    },

    {
        color: "js",
        label: `forEach`,
        code: `object.forEach((element, index, array) => {
	console.log(element)
})`
    },

    {
        color: "js",
        label: `While`,
        code: `while(true){
	console.log("in while loop")
}`
    },

    {
        color: "js",
        label: `doWhile`,
        code: `do {
	console.log("in do while loop")
}
while (true);`
    },

    {
        color: "js",
        label: `if`,
        code: `if(true){
	console.log("statement is true")
}`
    },

    {
        color: "js",
        label: `ifElse`,
        code: `if(true == false){
	console.log("statement 1 is true")
}
else{
	console.log("none of statement is true")
}`
    },

    {
        color: "js",
        label: `elseIf`,
        code: `if(true == false){
	console.log("statement 1 is true")
}
else if(false == false){
	console.log("statement 2 is true")
}
else{
	console.log("none of statement is true")
}`
    },

    {
        color: "js",
        label: `date`,
        code: `new Date()`
    },

    {
        color: "js",
        label: `setTimeout`,
        code: `setTimeout(() => {
	console.log("this log is printed after 1 second")
}, 1000)`
    },

    {
        color: "js",
        label: `clearTimeout`,
        code: `clearTimeout(varname) // only work if setTimeout is defined in a variable`
    },

    {
        color: "js",
        label: `setInterval`,
        code: `setInterval(() => {
	console.log("this log will be printed after every 1 second")
}, 1000)`
    },

    {
        color: "js",
        label: `clearInterval`,
        code: `clearInterval(varname) // only work if setInterval is defined in a variable`
    },

    {
        color: "js",
        label: `var`,
        code: `var x = "x";`
    },

    {
        color: "js",
        label: `let`,
        code: `let x = "x";`
    },

    {
        color: "js",
        label: `const`,
        code: `const x = "x";`
    },

    {
        color: "js",
        label: `prompt`,
        code: `prompt("this is a prompt");`
    },

    {
        color: "js",
        label: `alert`,
        code: `alert("this is an alert");`
    },

    {
        color: "js",
        label: `confirm`,
        code: `confirm("this is a confirm");`
    },

    {
        color: "js",
        label: `charAt`,
        code: `charAt()`
    },

    {
        color: "js",
        label: `charCodeAt`,
        code: `charCodeAt()`
    },

    {
        color: "js",
        label: `concat`,
        code: `concat()`
    },

    {
        color: "js",
        label: `endsWith`,
        code: `endsWith()`
    },

    {
        color: "js",
        label: `fromCharCode`,
        code: `fromCharCode()`
    },

    {
        color: "js",
        label: `includes`,
        code: `includes()`
    },

    {
        color: "js",
        label: `indexOf`,
        code: `indexOf()`
    },

    {
        color: "js",
        label: `lastIndexOf`,
        code: `lastIndexOf()`
    },

    {
        color: "js",
        label: `localeCompare`,
        code: `localeCompare()`
    },

    {
        color: "js",
        label: `match`,
        code: `match()`
    },

    {
        color: "js",
        label: `repeat`,
        code: `repeat()`
    },

    {
        color: "js",
        label: `replace`,
        code: `replace()`
    },

    {
        color: "js",
        label: `search`,
        code: `search()`
    },

    {
        color: "js",
        label: `slice`,
        code: `slice()`
    },

    {
        color: "js",
        label: `split`,
        code: `split()`
    },

    {
        color: "js",
        label: `startsWith`,
        code: `startsWith()`
    },

    {
        color: "js",
        label: `substr`,
        code: `substr()`
    },

    {
        color: "js",
        label: `substring`,
        code: `substring()`
    },

    {
        color: "js",
        label: `toLocaleLowerCase`,
        code: `toLocaleLowerCase()`
    },

    {
        color: "js",
        label: `toLocaleUpperCase`,
        code: `toLocaleUpperCase()`
    },

    {
        color: "js",
        label: `toLowerCase`,
        code: `toLowerCase()`
    },

    {
        color: "js",
        label: `toString`,
        code: `toString()`
    },

    {
        color: "js",
        label: `toUpperCase`,
        code: `toUpperCase()`
    },

    {
        color: "js",
        label: `trim`,
        code: `trim()`
    },

    {
        color: "js",
        label: `valueOf`,
        code: `valueOf()`
    },

    {
        color: "js",
        label: `array`,
        code: `[1,2,3]`
    },

    {
        color: "js",
        label: `object`,
        code: `{
	one: 1,
	two: 2,
	three: 3
}`
    },

    {
        color: "js",
        label: `length`,
        code: `.length`
    },

    {
        color: "js",
        label: `join`,
        code: `.join(seperator)`
    },

    {
        color: "js",
        label: `+`,
        code: `+`
    },

    {
        color: "js",
        label: `-`,
        code: `-`
    },

    {
        color: "js",
        label: `*`,
        code: `*`
    },

    {
        color: "js",
        label: `/`,
        code: `/`
    },

    {
        color: "js",
        label: `%`,
        code: `%`
    },

    {
        color: "js",
        label: `==`,
        code: `==`
    },

    {
        color: "js",
        label: `===`,
        code: `===`
    },

    {
        color: "js",
        label: `!=`,
        code: `!=`
    },

    {
        color: "js",
        label: `!==`,
        code: `!==`
    },

    {
        color: "js",
        label: `>`,
        code: `>`
    },

    {
        color: "js",
        label: `>=`,
        code: `>=`
    },

    {
        color: "js",
        label: `<`,
        code: `<`
    },

    {
        color: "js",
        label: `<=`,
        code: `<=`
    },

    {
        color: "js",
        label: `&&`,
        code: `&&`
    },

    {
        color: "js",
        label: `||`,
        code: `||`
    },

    {
        color: "js",
        label: `!`,
        code: `!`
    },

    {
        color: "js",
        label: `randomNumber`,
        code: `Math.floor((Math.random() * (max - min + 1)) + min)`
    },

    {
        color: "js",
        label: `absNum`,
        code: `Math.abs();`
    },

    {
        color: "js",
        label: `acosNum`,
        code: `Math.acos();`
    },

    {
        color: "js",
        label: `acoshNum`,
        code: `Math.acosh();`
    },

    {
        color: "js",
        label: `asinNum`,
        code: `Math.asin();`
    },

    {
        color: "js",
        label: `asinhNum`,
        code: `Math.asinh();`
    },

    {
        color: "js",
        label: `atanNum`,
        code: `Math.atan();`
    },

    {
        color: "js",
        label: `atan2Num`,
        code: `Math.atan2();`
    },

    {
        color: "js",
        label: `atanhNum`,
        code: `Math.atanh();`
    },

    {
        color: "js",
        label: `cbrtNum`,
        code: `Math.cbrt();`
    },

    {
        color: "js",
        label: `ceilNum`,
        code: `Math.ceil();`
    },

    {
        color: "js",
        label: `cosNum`,
        code: `Math.cos();`
    },

    {
        color: "js",
        label: `coshNum`,
        code: `Math.cosh();`
    },

    {
        color: "js",
        label: `expNum`,
        code: `Math.exp();`
    },

    {
        color: "js",
        label: `floorNum`,
        code: `Math.floor();`
    },

    {
        color: "js",
        label: `logNum`,
        code: `Math.log();`
    },

    {
        color: "js",
        label: `maxNum`,
        code: `Math.max();`
    },

    {
        color: "js",
        label: `minNum`,
        code: `Math.min();`
    },

    {
        color: "js",
        label: `powNum`,
        code: `Math.pow();`
    },

    {
        color: "js",
        label: `randomNum`,
        code: `Math.random();`
    },

    {
        color: "js",
        label: `roundNum`,
        code: `Math.round();`
    },

    {
        color: "js",
        label: `signNum`,
        code: `Math.sign();`
    },

    {
        color: "js",
        label: `sinNum`,
        code: `Math.sin();`
    },

    {
        color: "js",
        label: `sinhNum`,
        code: `Math.sinh();`
    },

    {
        color: "js",
        label: `sqrtNum`,
        code: `Math.sqrt();`
    },

    {
        color: "js",
        label: `tanNum`,
        code: `Math.tan();`
    },

    {
        color: "js",
        label: `tanhNum`,
        code: `Math.tanh();`
    },

    {
        color: "js",
        label: `truncNum`,
        code: `Math.trunc();`
    },

    {
        color: "js",
        label: `switchCase`,
        code: `switch (key) {
	case value:
		
		break;

	default:
		break;
}`
    },

    {
        color: "js",
        label: `break`,
        code: `break;`
    },

    {
        color: "js",
        label: `continue`,
        code: `continue;`
    },

    {
        color: "js",
        label: `typeOf`,
        code: `typeof();`
    },

    {
        color: "js",
        label: `Number`,
        code: `Number();`
    },

    {
        color: "js",
        label: `parseFloat`,
        code: `parseFloat();`
    },

    {
        color: "js",
        label: `parseInt`,
        code: `parseInt();`
    },

    {
        color: "js",
        label: `tryCatch`,
        code: `try {
	
}
catch (err) {
	
}`
    },

    {
        color: "js",
        label: `tryCatchFinally`,
        code: `try {
	
}
catch (err) {
	
}
finally {

}`
    },

    {
        color: "js",
        label: `throw`,
        code: `throw "value";`
    },

    {
        color: "js",
        label: `useStrict`,
        code: `"use strict";`
    },

    {
        color: "js",
        label: `noUseStrict`,
        code: `"no use strict";`
    },

    {
        color: "js",
        label: `this`,
        code: `this`
    },

    {
        color: "js",
        label: `arrowFunction`,
        code: `let name = () => {
	
}`
    },

    {
        color: "js",
        label: `function`,
        code: `function name(params) {
	
}`
    },

    {
        color: "js",
        label: `debugger`,
        code: `debugger;`
    },

    {
        color: "js",
        label: `promise`,
        code: `new Promise(function(resolve, reject){
	
}).then(() => {

}).catch(() => {

});`
    },

    {
        color: "js",
        label: `fetchApi`,
        code: `fetch("http://example.com/movies.json")
.then(response => {
	response.json()
})
.then(data => {
	console.log(data)
});`
    },

    {
        color: "js",
        label: `callFunction`,
        code: `name(params);`
    },
    {
        color: "js",
        label: `comment`,
        code: `// Comment`
    },

    {
        color: "js",
        label: `multiLineComment`,
        code: `/*
Multiline comment
*/`
    }
]

let clickFalseDrag = async (str) => {
    drager(await str)
    candrop = true
    drag()
}

for (i = 0; i < snippetsdroplet.length; i++) {
    let codes = snippetsdroplet[i].code
    afields.innerHTML += `
          <li tabindex="0" class="${snippetsdroplet[i].color.toLowerCase()}" ondrag='drager(${"`"}${codes}${"`"})' ondragend="drag()" onclick='clickFalseDrag(${"`"}${codes}${"`"})' draggable="true">${snippetsdroplet[i].label}</li>
          `
      }

function htmldrop() {
    afields.querySelectorAll(".html").forEach((e) => {
        e.style.display = "flex"
    })
    afields.querySelectorAll(".css").forEach((e) => {
        e.style.display = "none"
    })
    afields.querySelectorAll(".js").forEach((e) => {
        e.style.display = "none"
    })
}
function cssdrop() {
    afields.querySelectorAll(".css").forEach((e) => {
        e.style.display = "flex"
    })
    afields.querySelectorAll(".html").forEach((e) => {
        e.style.display = "none"
    })
    afields.querySelectorAll(".js").forEach((e) => {
        e.style.display = "none"
    })
}
function jsdrop() {
    afields.querySelectorAll(".js").forEach((e) => {
        e.style.display = "flex"
    })
    afields.querySelectorAll(".css").forEach((e) => {
        e.style.display = "none"
    })
    afields.querySelectorAll(".html").forEach((e) => {
        e.style.display = "none"
    })
}
htmldrop()