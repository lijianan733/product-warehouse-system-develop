/**
 * Created by nan on 2020/8/27.
 */
Ext.Loader.syncRequire([
    'CGP.pagecontentschemav3.view.canvas.view.ConstraintFieldSet',
    'CGP.pagecontentschemav3.view.ShapeConfigFieldSet',
    'CGP.common.rttypetortobject.view.RtTypeToRtObjectForm',
    'CGP.common.rttypetortobject.view.RtTypeToRtObjectFieldContainer',
    'CGP.pagecontentschemav3.model.PageContentSchema',
    'Ext.ux.form.field.RangeValueField',
    'CGP.pagecontentschemav3.view.canvas.config.Config',
    'CGP.pagecontentschemav3.view.ShapeConfigFieldSet',
    'CGP.dyparams.mixins.ExtraComponent'
])
Ext.onReady(function () {

    /**
     * 接受是否启用动态值配置
     */
    window.receiveDynamicValueConfigStatue = function (dynamicValueConfig, statue, targetClazz) {
        window.enablePCSElementsDynamic = statue || window.parent.enablePCSElementsDynamic;
        window.dynamicValueConfig = dynamicValueConfig || window.parent.dynamicValueConfig;
        window.targetClazz = targetClazz || window.parent.targetClazz;
        console.log(arguments)
        var PCSContentData = CGP.dyparams.mixins.ExtraComponent.buildPCSContextData(window.dynamicValueConfig?.parameters);
        var pcsContextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
            storeId: 'pcsContextStore',
            data: PCSContentData
        });
        JSSetLoading(true);
        setTimeout(function () {
            Ext.ComponentQuery.query('*').map(function (item) {
                var plugin = item.findPlugin('extra_component')
                if (plugin?.showExtraComponent) {
                    plugin.tagComplete();
                    if (statue) {
                        plugin.showExtraComponent();
                    } else {
                        plugin.hideExtraComponent();
                    }
                }
            })
            JSSetLoading(false);
        }, 100);
    };
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var pageContentSchemaId = JSGetQueryString('pageContentSchemaId');

    var recordId = JSGetQueryString('recordId');
    var form = Ext.create('CGP.pagecontentschemav3.view.canvas.view.EditCanvasFrom', {
        recordId: recordId,
        pageContentSchemaId: pageContentSchemaId,
        tbar: [
            {
                xtype: 'button',
                text: i18n.getKey('save'),
                iconCls: 'icon_save',
                handler: function (btn) {
                    var form = btn.ownerCt.ownerCt;
                    if (form.isValid()) {
                        form.setLoading(true);
                        setTimeout(function () {
                            var formData = form.getValue();
                            var data = [];
                            var store = form.canvasStore;
                            var controller = Ext.create('CGP.pagecontentschemav3.view.canvas.controller.Controller');
                            for (var i = 0; i < store.getCount(); i++) {
                                var recordData = store.getAt(i).getData();
                                if (recordData._id == formData._id) {
                                    data.push(formData);
                                } else {
                                    data.push(recordData);
                                }
                            }
                            if (form.createOrEdit == 'create') {
                                data.push(formData);
                            }
                            controller.saveCanvas(data, pageContentSchemaId, store, form.createOrEdit == 'edit' ? 'modifySuccess' : 'addsuccessful', form);
                            //保存动态值配置
                            var pcsController = Ext.create('CGP.pagecontentschemav3.controller.Controller');
                            var pcsData = pcsController.getPageContentSchema(pageContentSchemaId);
                            CGP.dyparams.mixins.ExtraComponent.saveDynamicValueConfig(window.dynamicValueConfig, window.enablePCSElementsDynamic, pcsData);
                        }, 50)
                    }
                }
            }
        ]

    });
    form.on('afterrender', function () {
        window.receiveDynamicValueConfigStatue(null, null, 'com.qpp.cgp.domain.bom.PageContentSchema');
    });
    page.add(form);

})
