/**
 * @Description:
 * @author nan
 * @date 2024/2/26
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.PageContentConfig',
    'CGP.materialmvt.view.BaseInfoForm'
])
Ext.define('CGP.materialmvt.view.EditTab', {
    extend: 'Ext.tab.Panel',
    alias: 'widget.edit_tab',
    editOrNew: null,
    recordId: null,
    mvtClazz: 'com.qpp.cgp.domain.bom.MaterialMvt',//PMVT | MMVT的clazz
    data: null,
    getValue: function () {
        var me = this;
        var data = me.data || {};
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            data = Ext.Object.merge(data, item.getValue());
        }
        return data;
    },
    setValue: function (data) {
        var me = this;
        me.data = data;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            item.setValue(data);
        }
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.isValid() == false) {
                isValid = false;
                break;
            }
        }
        return isValid;
    },
    initComponent: function () {
        var me = this;
        var contentAttributeStore = Ext.data.StoreManager.get('contentAttributeStore');
        var baseInfo = null;
        me.controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.controller.Controller');
        //bom结构版为5时的窗口
        baseInfo = Ext.create('CGP.materialmvt.view.BaseInfoForm', {
            record: me.record,
            editOrNew: me.editOrNew,
            productId: me.productId,
            bomVersion: me.schemaVersion,
            productConfigDesignId: me.productConfigDesignId,
            contentAttributeStore: contentAttributeStore,
            mvtClazz: me.mvtClazz
        });
        var pageContentConfig = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.PageContentConfig', {
            mvtClazz: me.mvtClazz
        });
        me.items = [baseInfo, pageContentConfig];
        me.tbar = [{
            xtype: 'button',
            text: i18n.getKey('save'),
            iconCls: 'icon_save',
            handler: function (btn) {
                var tabPanel = btn.ownerCt.ownerCt;
                if (tabPanel.isValid()) {
                    var data = tabPanel.getValue();
                    var controller = Ext.create('CGP.materialmvt.controller.Controller');
                    controller.saveMMVt(data, tabPanel);
                }
            }
        }];
        me.callParent();
    }
})
