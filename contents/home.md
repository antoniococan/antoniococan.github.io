#### Academic background

<div class="plain">

- <span class="when">2027</span> <strong>Postdoctoral Researcher, Mathematics</strong>, University of Jyväskylä  
  January to August 2027
- <span class="when">2022–2026</span> <strong>PhD, Mathematics</strong>, University of Jyväskylä  
  Thesis approved for public defence in December 2026.  
  Defence on 22 January 2027; expected graduation in February 2027.  
  Advisors: [Joonas Ilmavirta](https://users.jyu.fi/~jojapeil/) and [Anthony Várilly-Alvarado](https://math.rice.edu/~av15/)
- <span class="when">2019–2021</span> <strong>MSc, Mathematics</strong>, University of Gothenburg  
  Advisor: [Dennis Eriksson](https://denniseriksson-math.github.io/Dennis-Math/)
- <span class="when">2015–2019</span> <strong>BSc, Economics and Mathematics</strong>

</div>

#### Research interests

<dl class="fields">
<div><dt>Fields</dt><dd>Inverse problems, algebraic geometry, computational algebra</dd></div>
<div><dt>Computer algebra</dt><dd>Magma, Macaulay2, Mathematica</dd></div>
<div><dt>Programming</dt><dd>C, C++</dd></div>
</dl>

#### My research

Can the properties of a material be recovered from the way waves travel through it? I study this inverse problem in anisotropic materials, where the speed of a wave depends on its direction. The possible speeds are recorded by a surface given by polynomial equations, so questions about the material become questions in algebraic geometry. I explain this step by step in my blog series [What Waves Reveal](https://antoniococan.github.io/blogcocan/topics/research/what-waves-reveal/).

<div class="topic">
<div>

##### Elastic waves

For elastic waves this is the *slowness surface*. In two dimensions, my coauthors and I have shown that it can be singular in only two ways: it can cross itself, or a circle and an ellipse can touch.

</div>
<div class="pair">
<figure>
<svg viewBox="-102 -102 204 204" role="img" aria-label="Two crossed ellipses that meet at four marked points"><use href="static/assets/img/slowness-curve.svg#picture"></use></svg>
<figcaption>Crossing</figcaption>
</figure>
<figure>
<svg viewBox="-102 -102 204 204" role="img" aria-label="A circle and an ellipse inside it that touch at two marked points"><use href="static/assets/img/slowness-touching.svg#picture"></use></svg>
<figcaption>Touching</figcaption>
</figure>
</div>
</div>

<div class="topic continued">
<div>

We have also shown that it determines every oblique material, that is, every material that is not orthotropic. The curve of an orthotropic material is symmetric about two perpendicular lines.

</div>
<div class="pair">
<figure>
<svg viewBox="-102 -102 204 204" role="img" aria-label="A curve with two mirror lines that crosses itself at two marked points"><use href="static/assets/img/slowness-orthotropic.svg#picture"></use></svg>
<figcaption>Orthotropic</figcaption>
</figure>
<figure>
<svg viewBox="-102 -102 204 204" role="img" aria-label="A skewed curve without mirror lines that crosses itself at two marked points"><use href="static/assets/img/slowness-oblique.svg#picture"></use></svg>
<figcaption>Oblique</figcaption>
</figure>
</div>
</div>

<div class="topic">
<div>

##### Electromagnetic waves

For electromagnetic waves it is the *Fresnel surface*, which comes from Maxwell’s equations. We have shown that, for a generic material, it determines the permittivity and the permeability up to a natural symmetry. For isotropic permeability, we also know when it splits into a sphere and an ellipsoid.

</div>
<div class="pair">
<figure>
<svg viewBox="-104 -82 208 164" role="img" aria-label="A closed surface with one corner cut away; the surface inside meets it at a marked point"><use href="static/assets/img/fresnel-surface.svg#picture"></use></svg>
<figcaption>Biaxial: crossing</figcaption>
</figure>
<figure>
<svg viewBox="-104 -82 208 164" role="img" aria-label="An ellipsoid with one corner cut away; the sphere inside touches it at the top"><use href="static/assets/img/fresnel-uniaxial.svg#picture"></use></svg>
<figcaption>Uniaxial: touching</figcaption>
</figure>
</div>
</div>
