/**
 * Created by nan on 2020/8/24.
 * 注意对旧数据的兼容
 */
Ext.Loader.syncRequire([
    'CGP.pagecontentschemav3.model.PageContentSchema',
    'CGP.pagecontentschemav3.view.DisplayObjectEditForm',
    'CGP.pagecontentschemav3.view.TSpanFieldSet',
    'CGP.pagecontentschemav3.view.StyleFieldSet',
    'CGP.dyparams.mixins.ExtraComponent'
]);
Ext.onReady(function () {
    var websiteStore = Ext.create('CGP.common.store.Website');
    //页面的url参数。如果id不为null。说明是编辑。
    var urlParams = Ext.Object.fromQueryString(location.search);
    var pageContentSchemaId = JSGetQueryString('id');
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var editTab = Ext.create('CGP.pagecontentschemav3.view.EditTab', {
        pageContentSchemaId: pageContentSchemaId,

    });
    var fontStore = Ext.create('CGP.font.store.FontStore', {
        storeId: 'fontStore'
    });
    var colorStore = Ext.create('CGP.color.store.ColorStore', {
        storeId: 'colorStore',
        model: 'CGP.pagecontentschemav3.view.pagecontentitemplaceholders.model.ColorModel',
        params: {
            filter: Ext.JSON.encode([{
                name: 'clazz',
                type: 'string',
                value: 'com.qpp.cgp.domain.common.color.RgbColor'
            }])
        }
    });
    page.add(editTab);
    if (pageContentSchemaId) {
        CGP.pagecontentschemav3.model.PageContentSchema.load(pageContentSchemaId, {
            failure: function (record, operation) {
            },
            success: function (record, operation) {
                //do something if the load succeeded
                editTab.setValue(record.raw);
            },
            callback: function (record, operation) {
            }
        });
    }
})
