/**
 * @Description:
 * @author nan
 * @date 2023/8/26
 */
Ext.Loader.syncRequire([
    'CGP.productattributeversion.view.AttributeGridField'
])
Ext.define("CGP.productattributeversion.view.CreateAttributeVersionForm", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.create_attribute_version_form',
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
        var mainCategoryAttributeData = [];
        if (me.mainCategoryId) {
            var url = adminPath + 'api/productCategories/' + me.mainCategoryId + '/attribute';
            JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    mainCategoryAttributeData = responseText.data;
                }
            });
        }
        me.tbar = {
            xtype: 'uxedittoolbar',
            disabledButtons: ['create', 'copy', 'reset', 'config', 'help'],
            btnSave: {
                handler: function (btn) {
                    var form = btn.ownerCt.ownerCt;
                    if (form.isValid()) {
                        var data = form.getValue();
                        var controller = Ext.create('CGP.productattributeversion.controller.Controller');
                        controller.createVersion(data, form.productId);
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
                value: 'DRAFT',
                readOnly: true,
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
            {
                xtype: 'booleancombo',
                name: 'attributeRelationDesignMethod',
                itemId: 'attributeRelationDesignMethod',
                value: false,
                fieldLabel: i18n.getKey('builder是否重算designMethod'),
                tipInfo:'在builder界面中，如果该配置为true,则修改完任意属性后，会去重新计算是否支持随机卡'
            },
            {
                xtype: 'splitbar',
                width: '100%',
                title: '<font color="green" style="font-weight: bold">Sku属性</font>'
            },
            {
                xtype: 'attribute_gridField',
                name: 'skuAttribute',
                itemId: 'skuAttribute',
                width: '100%',
                isSku: true,
                mainCategoryAttributeData: mainCategoryAttributeData,
                allowBlank: true,
            },
            {
                xtype: 'splitbar',
                width: '100%',
                title: '<font color="green" style="font-weight: bold">非Sku属性</font>'
            },
            {
                xtype: 'attribute_gridField',
                name: 'notSkuAttribute',
                itemId: 'notSkuAttribute',
                width: '100%',
                isSku: false,
                allowBlank: true,
            },
        ];
        me.callParent();
    }

});