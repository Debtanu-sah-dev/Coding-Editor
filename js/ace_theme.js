define("ace/theme/custom", ["require", "exports", "module", "ace/lib/dom"], function (e, t, n) {
    t.isDark = !0, t.cssClass = "ace-custom", t.cssText = `@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Mono&display=swap');

    .ace-custom .ace_gutter {
        background: #282828;
        color: #8F908A
    }
    
    .ace-custom .ace_print-margin {
        width: 1px;
        background: #505050
    }
    
    .ace-custom {
        background-color: #202020;
        color: #ffffff;
        font-family: 'Noto Sans Mono', monospace;
    }
    
    .ace-custom .ace_cursor {
        color: #F8F8F0
    }
    
    .ace-custom .ace_marker-layer .ace_selection {
        background: #383838
    }
    
    .ace-custom.ace_multiselect .ace_selection.ace_start {
        box-shadow: 0 0 3px 0px #202020;
    }
    
    .ace-custom .ace_marker-layer .ace_step {
        background: rgb(102, 82, 0)
    }
    
    .ace-custom .ace_marker-layer .ace_bracket {
        margin: -1px 0 0 -1px;
        border: 1px solid #49483E
    }
    
    .ace-custom .ace_active-line {
        background: #1a1a1a;
    }
    
    .ace-custom .ace_gutter-active-line {
        background-color: #1d1d1d
    }
    
    .ace-custom .ace_marker-layer .ace_selected-word {
        border: 1px solid #49483E
    }
    
    .ace-custom .ace_invisible {
        color: #52524d
    }
    
    .ace-custom .ace_entity.ace_name.ace_tag,
    .ace-custom .ace_keyword,
    .ace-custom .ace_meta.ace_tag,
    .ace-custom .ace_storage {
        color: #F92672;
    }
    
    .ace-custom .ace_punctuation,
    .ace-custom .ace_punctuation.ace_tag {
        color: #fff
    }
    
    .ace-custom .ace_constant.ace_character,
    .ace-custom .ace_constant.ace_language,
    .ace-custom .ace_constant.ace_numeric,
    .ace-custom .ace_constant.ace_other {
        color: #AE81FF
    }
    
    .ace-custom .ace_invalid {
        color: #F8F8F0;
        background-color: #F92672
    }
    
    .ace-custom .ace_invalid.ace_deprecated {
        color: #F8F8F0;
        background-color: #AE81FF
    }
    
    .ace-custom .ace_support.ace_constant,
    .ace-custom .ace_support.ace_function {
        color: #00b1ff
    }
    
    .ace-custom .ace_fold {
        background-color: #A6E22E;
        border-color: #F8F8F2
    }
    
    .ace-custom .ace_storage.ace_type,
    .ace-custom .ace_support.ace_class,
    .ace-custom .ace_support.ace_type {
        font-style: italic;
        color: #00b1ff
    }
    
    .ace-custom .ace_entity.ace_name.ace_function,
    .ace-custom .ace_entity.ace_other,
    .ace-custom .ace_entity.ace_other.ace_attribute-name,
    .ace-custom .ace_variable {
        color: #aaff00
    }
    
    .ace-custom .ace_variable.ace_parameter {
        font-style: italic;
        color: #FD971F
    }
    
    .ace-custom .ace_string {
        color: #ffee50
    }
    
    .ace-custom .ace_comment {
        color: #75715E
    }
    
    .ace-custom .ace_indent-guide {
        background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAACCAYAAACZgbYnAAAAEklEQVQImWPQ0FD0ZXBzd/wPAAjVAoxeSgNeAAAAAElFTkSuQmCC) right repeat-y
    }
    
    .ace-custom .ace_paren{
        color:#d4a7ff;
    }
    
    .ace-custom .ace_punctuation.ace_operator{
        color:#ffa3f9;
    }
    
    .ace-custom .ace_identifier{
        color:#ffdeee;
    }
    
    .ace-custom .ace_search{
        filter:invert(93%)grayscale(1);
    }
    .ace-custom .ace_tooltip {
        background: #333;
        color: white;
        border: none;
        font-family: monospace;
        padding: 2vh;
        outline: none;
      }
      
      .ace_tooltip > hr {
        border: 1px solid white;
        opacity: 1;
        margin: 1vh 0;
      }
      
      .ace_tooltip > b {
        font-weight: 700;
        font-size: 3vmin;
        color: #f92672;
      }

      .ace_tooltip {
        background: #333 !important;
        color:#fff;
        border: none;
        font-family: monospace;
        padding: 2vh;
        outline: none;
      }
      
      .ace-custom .ace_fold {
        background-color: #f92672 !important;
        border: none !important;
        background-image: url("../image/triple dot.svg") !important;
        background-size: contain !important;
      }
      
      .ace-custom .ace_fold-widget {
        background-color: #f92672aa !important;
        color: white !important;
        height: 90% !important;
        position: absolute;
        top: 50%;
        -webkit-transform: translatey(-50%);
            -ms-transform: translatey(-50%);
                transform: translatey(-50%);
        -webkit-transition: 0.2s;
        -o-transition: 0.2s;
        transition: 0.2s;
        border: none;
      }
      
      .ace-custom .ace_fold-widget:hover {
        background-color: #f92672 !important;
        color: white !important;
        position: absolute;
        top: 50%;
        -webkit-transform: translatey(-50%);
            -ms-transform: translatey(-50%);
                transform: translatey(-50%);
        border: none;
      }
      .ace-custom.ace_autocomplete .ace_completion-highlight{
        color: #f92672 !important;
      }
      
      .ace-custom.ace_autocomplete .ace_marker-layer .ace_active-line{
        background-color: #812143 !important;
      }
      
      .ace-custom.ace_autocomplete{
        border: none;
        box-shadow: none;
        width: max-content;
      }
      
      
      .ace-custom.ace_autocomplete .ace_line-hover{
        background-color: #f9267266 !important;
        margin: 0;
        border-color: #f92672 !important;
      }`;
    var r = e("../lib/dom");
    r.importCssString(t.cssText, t.cssClass)
});
(function () {
    window.require(["ace/theme/custom"], function (m) {
        if (typeof module == "object" && typeof exports == "object" && module) {
            module.exports = m;
        }
    });
})();

