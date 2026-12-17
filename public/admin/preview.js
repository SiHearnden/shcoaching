// Live preview for the Decap CMS editor. It draws the website's sections
// (styled by preview.css) from the values being edited, so Simon sees a
// layout like the real site rather than a list of fields.
(function () {
  var h = function () {
    return window.React.createElement.apply(null, arguments);
  };

  function list(items, render) {
    return (items || []).map(function (item, i) {
      return render(item, i);
    });
  }

  function Preview(props) {
    var entry = props.entry;
    var getAsset = props.getAsset;
    var raw = entry && entry.getIn ? entry.getIn(["data"]) : null;
    var d = raw && raw.toJS ? raw.toJS() : {};

    function asset(path) {
      if (!path) return "";
      try {
        return getAsset ? String(getAsset(path)) : path;
      } catch (e) {
        return path;
      }
    }

    var hero = d.hero || {};
    var coaching = d.coaching || {};
    var about = d.about || {};
    var approach = d.approach || {};
    var contact = d.contact || {};
    var footer = d.footer || {};
    var brand = d.brand || {};
    var topbar = d.topbar || {};

    return h(
      "div",
      { className: "sp" },

      h("div", { className: "sp-note" }, "Preview: the live site has animations that this view doesn't show."),

      // top bar and header
      h("div", { className: "sp-topbar" }, topbar.left, " ", h("span", { className: "sp-topbar-r" }, topbar.right)),
      h(
        "div",
        { className: "sp-header" },
        h(
          "div",
          { className: "sp-brand" },
          h("img", { src: asset(brand.logo), alt: "", className: "sp-logo" }),
          h("span", null, brand.name, h("small", null, brand.tagline))
        ),
        h(
          "div",
          { className: "sp-nav" },
          list(d.nav, function (n, i) {
            return h("span", { key: i }, n.label);
          }),
          d.navCta ? h("span", { className: "sp-btn" }, d.navCta.label) : null
        )
      ),

      // hero
      h(
        "div",
        { className: "sp-hero" },
        h(
          "div",
          { className: "sp-hero-text" },
          h("div", { className: "sp-eyebrow" }, hero.eyebrow),
          h(
            "h1",
            null,
            hero.headline,
            " ",
            h("em", null, hero.headlineHighlight)
          ),
          h("p", null, hero.body),
          h("div", { className: "sp-tagline" }, hero.tagline),
          hero.cta ? h("span", { className: "sp-btn" }, hero.cta.label) : null
        ),
        hero.logo ? h("img", { src: asset(hero.logo), alt: "", className: "sp-hero-logo" }) : null
      ),

      // marquee
      h(
        "div",
        { className: "sp-marquee" },
        (d.marquee || []).join("   •   ")
      ),

      // coaching
      h(
        "div",
        { className: "sp-section" },
        h("div", { className: "sp-eyebrow dark" }, coaching.eyebrow),
        h("h2", null, coaching.title),
        h("p", { className: "sp-lead" }, coaching.intro),
        h(
          "div",
          { className: "sp-cards" },
          list(coaching.cards, function (c, i) {
            return h(
              "div",
              { key: i, className: "sp-card" },
              h("div", { className: "sp-icon" }, c.icon),
              h("span", { className: c.limited ? "sp-pill limited" : "sp-pill" }, c.pill),
              h("h3", null, c.title),
              h("p", null, c.body),
              h(
                "ul",
                null,
                list(c.points, function (p, j) {
                  return h("li", { key: j }, p);
                })
              ),
              c.cta ? h("span", { className: "sp-btn small" }, c.cta.label) : null
            );
          })
        )
      ),

      // about
      h(
        "div",
        { className: "sp-section soft" },
        h(
          "div",
          { className: "sp-about" },
          about.photo
            ? h("img", { src: asset(about.photo), alt: "", className: "sp-photo" })
            : h(
                "div",
                { className: "sp-photo placeholder" },
                h("strong", null, about.photoHeading),
                h("span", null, about.photoCaption)
              ),
          h(
            "div",
            null,
            h("div", { className: "sp-eyebrow dark" }, about.eyebrow),
            h("h2", null, about.title),
            h("p", { className: "sp-lead" }, about.lead),
            h("p", null, about.body),
            h(
              "div",
              { className: "sp-values" },
              list(about.values, function (v, i) {
                return h("div", { key: i, className: "sp-value" }, h("b", null, v.title), h("span", null, v.text));
              })
            )
          )
        )
      ),

      // approach
      h(
        "div",
        { className: "sp-section" },
        h("div", { className: "sp-eyebrow dark" }, approach.eyebrow),
        h("h2", null, approach.title),
        h("p", { className: "sp-lead" }, approach.intro),
        h(
          "div",
          { className: "sp-steps" },
          list(approach.steps, function (s, i) {
            return h(
              "div",
              { key: i, className: "sp-step" },
              h("div", { className: "sp-num" }, s.num),
              h("h3", null, s.title),
              h("p", null, s.text)
            );
          })
        ),
        h(
          "div",
          { className: "sp-tools" },
          list(approach.tools, function (t, i) {
            return h("span", { key: i }, t);
          })
        )
      ),

      // contact
      h(
        "div",
        { className: "sp-contact" },
        h("div", { className: "sp-eyebrow" }, contact.eyebrow),
        h("h2", null, contact.title),
        h("p", null, contact.intro),
        h("p", null, h("strong", null, "Coaching prices: "), contact.pricing),
        h(
          "div",
          { className: "sp-box" },
          h("h3", null, contact.boxTitle),
          h("p", null, contact.boxText),
          h("p", null, h("strong", null, "Email: "), contact.email),
          h("span", { className: "sp-btn" }, contact.buttonLabel)
        )
      ),

      // footer
      h(
        "div",
        { className: "sp-footer" },
        h("span", null, "© " + (footer.copyright || "")),
        h("span", null, footer.tagline),
        h("span", null, footer.location)
      )
    );
  }

  window.CMS.registerPreviewStyle("/admin/preview.css");
  window.CMS.registerPreviewTemplate("site", Preview);
})();
