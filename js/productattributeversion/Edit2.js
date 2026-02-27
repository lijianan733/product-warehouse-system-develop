/**
 * @Description:
 * @author nan
 * @date 2023/8/28
 */
Ext.Loader.syncRequire([
    'CGP.productattributeversion.model.ProductAttributeVersionModel',
])
Ext.onReady(function () {
    var page = Ext.widget({
        block: 'productattributeversion',
        xtype: 'uxeditpage',
        gridPage: 'main.html',
        tbarCfg: {
            disabledButtons: ['create', 'copy', 'reset', 'config', 'help', 'grid'],
            hiddenButtons: ['create', 'copy',],
        },
        formCfg: {
            model: 'CGP.productattributeversion.model.ProductAttributeVersionModel',
            remoteCfg: false,
            layout: 'vbox',
            items: [
                {
                    xtype: 'hiddenfield',
                    name: 'product',
                    itemId: 'product',
                    fieldLabel: i18n.getKey('product'),
                    diyGetValue: function () {
                        return {
                            id: this.getValue(),
                            type: 'CONFIGURABLE',
                            clazz: 'com.qpp.cgp.domain.product.ConfigurableProduct',
                        }
                    },
                    diySetValue: function (data) {
                        this.setValue(data.id);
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
                    value: 'com.qpp.cgp.domain.product.attribute.VersionedProductAttribute',
                    diySetValue: Ext.emptyFn,
                },
                {
                    xtype: 'textfield',
                    name: 'version',
                    itemId: 'version',
                    fieldLabel: i18n.getKey('version'),
                    readOnly: true,
                    fieldStyle: 'background-color:silver',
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
                {
                    xtype: 'booleancombo',
                    name: 'attributeRelationDesignMethod',
                    itemId: 'attributeRelationDesignMethod',
                    value: false,
                    fieldLabel: i18n.getKey('builder是否重算designMethod'),
                    tipInfo:'在builder界面中，如果该配置为true,则修改完任意属性后，会去重新计算是否支持随机卡'
                },
                {
                    xtype: 'displayfield',
                    fieldLabel: '创建人',
                    name: 'createUserEmail',
                    itemId: 'createUserEmail'
                },
                {
                    xtype: 'displayfield',
                    fieldLabel: '创建时间',
                    name: 'createdDate',
                    itemId: 'createdDate',
                    diySetValue: function (data) {
                        var me = this;
                        if (data) {
                            me.show();
                            var value = Ext.Date.format(new Date(data), 'Y/m/d H:i');
                            me.setValue(value);
                        } else {
                            me.hide();
                        }
                    }
                },
                {
                    xtype: 'displayfield',
                    fieldLabel: '修改人',
                    name: 'modifiedUserEmail',
                    itemId: 'modifiedUserEmail',
                    diySetValue: function (data) {
                        var me = this;
                        if (data) {
                            me.show();
                            var value = Ext.Date.format(new Date(data), 'Y/m/d H:i');
                            me.setValue(value);
                        } else {
                            me.hide();
                        }
                    }
                },
                {
                    xtype: 'displayfield',
                    fieldLabel: '修改时间',
                    name: 'modifiedDate',
                    itemId: 'modifiedDate',
                    diySetValue: function (data) {
                        var me = this;
                        if (data) {
                            me.show();
                            var value = Ext.Date.format(new Date(data), 'Y/m/d H:i');
                            me.setValue(value);
                        } else {
                            me.hide();
                        }
                    }
                },
            ]
        }
    });
});
