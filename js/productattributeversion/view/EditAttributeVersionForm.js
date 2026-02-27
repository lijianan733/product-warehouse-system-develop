/**
 * @Description:
 * @author nan
 * @date 2023/8/28
 */
/**
 * @Description:
 * @author nan
 * @date 2023/8/26
 */
Ext.Loader.syncRequire([
    'CGP.productattributeversion.view.AttributeGridField'
])
Ext.define("CGP.productattributeversion.view.EditAttributeVersionForm", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.edit_attribute_version_form',
    defaults: {
        margin: '5 25',
        width: 450,
        allowBlank: false,
    },
    productId: null,
    mainCategoryId: null,
    autoScroll: true,
    initComponent: function () {
        var me = this;
        me.tbar = {
            xtype: 'uxedittoolbar',
            disabledButtons: ['create', 'copy', 'reset', 'config', 'help', 'grid'],
            hiddenButtons: ['create', 'copy',],
            btnSave: {
                handler: function (btn) {
                    var form = btn.ownerCt.ownerCt;
                    if (form.isValid()) {
                        var data = form.getValue();
                        var controller = Ext.create('CGP.productattributeversion.controller.Controller');
                        controller.modifyVersion(data, form.productId);
                    }
                }
            }
        };
        me.items = [
            {
                xtype: 'hiddenfield',
                name: 'product',
                itemId: 'product',
                fieldLabel: i18n.getKey('product'),
                value: me.productId,
                diyGetValue: function () {
                    return {
                        id: this.getValue(),
                        type: 'CONFIGURABLE',
                        clazz: 'com.qpp.cgp.domain.product.ConfigurableProduct',
                    }
                }
            },
            {
                xtype: 'hiddenfield',
                name: '_id',
                itemId: '_id',
                fieldLabel: i18n.getKey('_id'),
            },
            {
                xtype: 'hiddenfield',
                name: 'clazz',
                itemId: 'clazz',
                fieldLabel: i18n.getKey('clazz'),
                value: 'com.qpp.cgp.domain.product.attribute.VersionedProductAttribute'
            },
            { //'DRAFT', 'TEST', 'RELEASE'
                xtype: 'combo',
                name: 'status',
                itemId: 'status',
                fieldLabel: i18n.getKey('status'),
                valueField: 'value',
                displayField: 'display',
                editable: false,
                store: {
                    xtype: 'store',
                    fields: ['value', 'display'],
                    data: [{
                        value: 'DRAFT',
                        display: '草稿'
                    }, {
                        value: 'TEST',
                        display: '测试'
                    }, {
                        value: 'RELEASE',
                        display: '上线'
                    }],
                }
            },
            {
                xtype: 'textarea',
                name: 'remark',
                itemId: 'remark',
                fieldLabel: i18n.getKey('remark'),
            },
        ];
        me.callParent();
    }

});