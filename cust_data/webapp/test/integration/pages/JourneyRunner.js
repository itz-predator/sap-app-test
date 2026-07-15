sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"rs/custdata/test/integration/pages/CategoriesList.gen",
	"rs/custdata/test/integration/pages/CategoriesObjectPage.gen",
	"rs/custdata/test/integration/pages/ProductsObjectPage.gen"
], function (JourneyRunner, CategoriesListGenerated, CategoriesObjectPageGenerated, ProductsObjectPageGenerated) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('rs/custdata') + '/test/flp.html#app-preview',
        pages: {
			onTheCategoriesListGenerated: CategoriesListGenerated,
			onTheCategoriesObjectPageGenerated: CategoriesObjectPageGenerated,
			onTheProductsObjectPageGenerated: ProductsObjectPageGenerated
        },
        async: true
    });

    return runner;
});

