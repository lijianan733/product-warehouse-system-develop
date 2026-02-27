/**
 * @Description:
 * @author nan
 * @date 2023/11/2
 */
Ext.Loader.syncRequire([
    'CGP.language.view.LanguageCodeGridCombo'
])
Ext.onReady(function () {
    var productId = JSGetQueryString('productId');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('产品销售描述信息'),
        block: 'productdescription',
        editPage: 'edit.html',
        tbarCfg: {
            btnCreate: {
                handler: function (view) {
                    JSOpen({
                        id: 'productdescription_edit',
                        url: path + 'partials/productdescription/edit.html' +
                            '?productId=' + productId,
                        title: i18n.getKey('create') + i18n.getKey('产品销售描述信息'),
                        refresh: true
                    });
                }
            },
            btnExport: {
                disabled: false,
                iconCls: 'icon_test',
                text: '测试',
                handler: function (view) {
                    console.log('xxxxxxxxxxxx');
                    var win = Ext.create('Ext.window.Window', {
                        modal: true,
                        constrain: true,
                        title: '测试运行产品销售描述',
                        layout: 'fit',
                        items: [
                            {
                                xtype: 'errorstrickform',
                                itemId: 'form',
                                name: 'form',
                                layout: {
                                    type: 'vbox',
                                },
                                defaults: {
                                    margin: '5 25'
                                },
                                items: [
                                    {
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('propertyModelId'),
                                        name: 'propertyModelId',
                                        allowBlank: false,
                                        itemId: 'propertyModelId',
                                    },
                                    {
                                        xtype: 'language_code_gridcombo',
                                        fieldLabel: i18n.getKey('语言代码'),
                                        name: 'languageCode',
                                        allowBlank: false,
                                        itemId: 'languageCode',
                                    },
                                    {
                                        xtype: 'textarea',
                                        fieldLabel: i18n.getKey('运行结果'),
                                        name: 'result',
                                        hidden: true,
                                        minWidth: 600,
                                        flex: 1,
                                        allowBlank: true,
                                        itemId: 'result',
                                    }
                                ]
                            }
                        ],
                        bbar: {
                            xtype: 'bottomtoolbar',
                            saveBtnCfg: {
                                handler: function (btn) {
                                    var win = btn.ownerCt.ownerCt;
                                    var form = win.getComponent('form');
                                    if (form.isValid()) {
                                        var data = form.getValue();
                                        var url = adminPath + `api/productDescriptions/valid/${data.propertyModelId}?languageCode=${data.languageCode}`;
                                        JSAjaxRequest(url, 'GET', true, null, false, function (require, success, response) {
                                            if (success) {
                                                var responseText = Ext.JSON.decode(response.responseText);
                                                if (responseText.success) {
                                                    form.getComponent('result').setVisible(true);
                                                    form.getComponent('result').setValue(responseText.data);
                                                }
                                            }
                                        });
                                    }
                                }
                            }
                        }
                    });
                    win.show();
                }
            }
        },
        gridCfg: {
            editActionHandler: function (gridView, rowIndex, colIndex, view, event, record, dom) {//编辑按钮的操作
                JSOpen({
                    id: 'productdescription_edit',
                    url: path + 'partials/productdescription/edit.html' +
                        '?productId=' + productId +
                        '&id=' + record.getId(),
                    title: i18n.getKey('edit') + i18n.getKey('产品销售描述信息') + `(Id:${record.getId()})`,
                    refresh: true
                })
            },
            store: Ext.create("CGP.productdescription.store.ProductDescriptionStore"),
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    width: 90,
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                },
                {
                    text: i18n.getKey('语言代码'),
                    dataIndex: 'languageCode',
                },
                {
                    xtype: 'atagcolumn',
                    text: i18n.getKey('描述信息'),
                    dataIndex: 'description',
                    flex: 1,
                    getDisplayName: function (value, metaData, record) {
                        return '<a href="#" style="color: blue">查看</a>';
                    },
                    clickHandler: function (value, metaData, record) {
                        var expression = value.expression.expression;
                        JSShowExpression(expression, '查看描述信息表达式');
                    }
                },
            ]
        },
        filterCfg: {
            items: [
                {
                    xtype: 'textfield',
                    name: '_id',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    xtype: 'textfield',
                    name: 'name',
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name'
                },
                {
                    xtype: 'numberfield',
                    name: 'product.id',
                    hidden: true,
                    itemId: 'product.id',
                    value: productId,
                    fieldLabel: i18n.getKey('productId'),
                }
            ]
        }
    });
});
