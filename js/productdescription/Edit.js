/**
 * @Description:产品销售描述信息
 * @author nan
 * @date 2023/11/2
 */
/**
 * Created by nan on 2020/10/29
 */
Ext.Loader.syncRequire([
    'CGP.productdescription.model.ProductDescriptionModel',
    'CGP.language.view.LanguageCodeGridCombo',
    'CGP.common.condition.view.ExpressionTextarea',
]);
Ext.onReady(function () {
    var productId = JSGetQueryString('productId');
    var contentData = JSBuildProductContentData(productId);
    var contentAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
        data: contentData
    });
    var page = Ext.widget({
        xtype: 'uxeditpage',
        i18nblock: i18n.getKey('产品销售描述信息'),
        block: 'productdescription',
        gridPage: 'main.html',
        formCfg: {
            model: 'CGP.productdescription.model.ProductDescriptionModel',
            layout: {
                type: 'vbox'
            },
            fieldDefaults: {},
            defaults: {
                margin: '5 25',
                width: 350,
            },
            isValidForItems: true,
            useForEach: true,
            items: [
                {
                    xtype: 'hiddenfield',
                    name: '_id',
                    itemId: '_id'
                },
                {
                    xtype: 'hiddenfield',
                    name: 'clazz',
                    itemId: 'clazz',
                    value: 'com.qpp.cgp.domain.product.description.ProductDescription'
                },
                {
                    xtype: 'hiddenfield',
                    name: 'product',
                    itemId: 'product',
                    diyGetValue: function (data) {
                        var me = this;
                        return {
                            id: me.getValue() || JSGetQueryString('productId'),
                            type: "Configurable",
                            clazz: "com.qpp.cgp.domain.product.ConfigurableProduct",
                        };
                    },
                    diySetValue: function (data) {
                        var me = this;
                        me.setValue(data?.id);
                    }
                },
                {
                    xtype: 'textfield',
                    name: 'name',
                    itemId: 'name',
                    allowBlank: false,
                    fieldLabel: i18n.getKey('name')
                },
                {
                    xtype: 'language_code_gridcombo',
                    fieldLabel: i18n.getKey('语言代码'),
                    name: 'languageCode',
                    allowBlank: false,
                    itemId: 'languageCode',
                    listeners: {
                        change: function (field, newValue, oldValue) {
                            var locale = field.ownerCt.getComponent('locale');
                            locale.setValue(newValue);
                        }
                    }
                },
                {
                    xtype: 'hiddenfield',
                    fieldLabel: i18n.getKey('locale'),
                    name: 'locale',
                    allowBlank: false,
                    itemId: 'locale',
                },
                {
                    xtype: 'expression_textarea',
                    height: 450,
                    width: '100%',
                    name: 'descriptionDTO',
                    itemId: 'descriptionDTO',
                    allowBlank: false,
                    contentAttributeStore: contentAttributeStore,
                    fieldLabel: i18n.getKey('模板表达式'),
                    valueType:'String',
                    hideToolbar: {
                        hideEdit: false,
                        hideConfig: false,
                        hideExpression: false,
                        hideTest: true,
                    },
                },
                {
                    xtype: 'hiddenfield',
                    height: 450,
                    width: '100%',
                    name: 'description',
                    itemId: 'description',
                    expression: null,
                    diyGetValue: function () {
                        var me = this;
                        var descriptionDTO = me.ownerCt.getComponent('descriptionDTO');
                        var expression = descriptionDTO.getExpression('valueEx');
                        return (expression);
                    },
                    diySetValue: function (data) {
                        var me = this;
                        return me.expression;
                    }
                }
            ]
        }
    });
});