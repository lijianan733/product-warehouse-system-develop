Ext.Loader.setConfig({
    disableCaching: false
});
Ext.application({
    requires: ['Ext.container.Viewport', "CGP.productcategory.config.Config"],
    name: 'CGP.productcategory',

    appFolder: 'app',
    controllers: [
        'ProductCategory',
        'Information'
    ],

    launch: function () {

        Ext.create('Ext.container.Viewport', {
            layout: 'border',
            defaults: {
                split: true,
                hideCollapseTool: true
            },
            items: [
                {
                    xtype: 'productcategorytree',
                    isMain: true,
                    website: CGP.productcategory.config.Config.website,
                    region: 'west',
                    width: 350,
                    itemId: 'leftTreePanel',
                    viewConfig: {
                        stripeRows: true,
                        enableTextSelection: true,
                        plugins: {
                            ptype: 'treeviewdragdrop',
                            enableDrag: false,
                            enableDrop: false
                        }
                    }
                },
                {
                    xtype: 'productcategoryinfo',
                    region: 'center',
                    isMain: true
                }
            ]
        })

    }
});
