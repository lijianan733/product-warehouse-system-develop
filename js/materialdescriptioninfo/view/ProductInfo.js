/**
 * @author xiu
 * @date 2023/4/24
 */
Ext.define('CGP.materialdescriptioninfo.view.ProductInfo', {
    extend: "Ext.panel.Panel",
    layout: 'fit',
    bomId: null,
    materialId: null,
    productId: null,
    initComponent: function () {
        var me = this,
            {productId, materialId} = me,
            controller = Ext.create('CGP.materialdescriptioninfo.controller.Controller'),
            data = controller.queryProductDescriptionInfo(me.bomId) || [];
        me.dataId = data?._id || '';
        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'errorstrickform',
                layout: 'fit',
                tbar: [
                    {
                        xtype: 'button',
                        text: i18n.getKey('save'),
                        iconCls: 'icon_save',
                        postCount: 0,
                        handler: function (view) {
                            var form = view.ownerCt.ownerCt,
                                value = form.getValue(),
                                data = controller.queryProductDescriptionInfo(me.bomId);

                            me.dataId = data?._id || '';

                            var isPOST = !data,
                                method = isPOST ? 'POST' : 'PUT',
                                url = adminPath + 'api/ProductMaterialDescription/' + me.dataId,
                                successMsg = me.dataId ? i18n.getKey('saveSuccess') : i18n.getKey('addsuccessful');

                            if (form.isValid()) {
                                var postData = {
                                    "_id": me.dataId,
                                    "clazz": "com.qpp.cgp.domain.product.materialdescription.ProductMaterialDescription",
                                    "bom": {
                                        "id": me.bomId,
                                    },
                                    "materialDescription": data?.materialDescription || [],
                                }
                                postData.description = value.description;
                                JSSetLoading(true);
                                JSAjaxRequest(url, method, true, postData, successMsg, function (require, success, response) {
                                    JSSetLoading(false);
                                    if (success) {
                                        var responseMessage = Ext.JSON.decode(response.responseText);
                                        // post后改完put请求
                                        if (responseMessage.success) {
                                            method === 'POST' && view.postCount++;
                                            me.dataId = responseMessage?.data._id || '';
                                        }
                                    }
                                })
                            }
                        }
                    },
                    {
                        xtype: 'textfield',
                        itemId: 'propertyModelId',
                        emptyText: 'propertyModelId',
                        width: 110,
                        margin: '5 0 0 20',
                        listeners: {
                            change: function (comp, newValue, oldValue) {
                                var fieldcontainer = comp.ownerCt,
                                    checkResult = fieldcontainer.getComponent('checkResult');
                                checkResult.setDisabled(!(newValue.length > 0))
                            }
                        }
                    },
                    {
                        xtype: 'button',
                        text: i18n.getKey('check') + i18n.getKey('value') + i18n.getKey('template') + i18n.getKey('result'),
                        iconCls: 'icon_check',
                        itemId: 'checkResult',
                        disabled: true,
                        margin: '5 0 0 5',
                        tooltip: '仅测试最近一次保存的数据!',
                        handler: function (btn) {
                            var fieldcontainer = btn.ownerCt,
                                propertyModelId = fieldcontainer.getComponent('propertyModelId').getValue(),
                                url = adminPath + 'api/materialDesc/propertyModel/' + propertyModelId + '/validator?bomConfigId=' + me.bomId;

                            JSAjaxRequest(url, 'GET', true, null, null, function (require, success, response) {
                                var responseMessage = Ext.JSON.decode(response.responseText);
                                if (responseMessage.success) {
                                    Ext.create('Ext.window.Window', {
                                        constrain: true,
                                        title: i18n.getKey('value') + i18n.getKey('template') + i18n.getKey('result'),
                                        layout: 'fit',
                                        width: 400,
                                        items: [
                                            {
                                                xtype: 'displayfield',
                                                itemId: 'displayfield',
                                                margin: 5,
                                                value: responseMessage.data
                                            }
                                        ],
                                        bbar: {
                                            xtype: 'bottomtoolbar',
                                            saveBtnCfg: {
                                                text: i18n.getKey('copy'),
                                                iconCls: 'icon_verification',
                                                handler: function (btn) {
                                                    var win = btn.ownerCt.ownerCt;
                                                    var displayfield = win.getComponent('displayfield');
                                                    JSCopyText(displayfield.getValue());
                                                    win.close();
                                                }
                                            },
                                        }
                                    }).show();
                                }
                            }, true)
                        }
                    },
                    {
                        xtype: 'button',
                        text: '<font style="text-decoration: none;color:blue">' + i18n.getKey('get') + i18n.getKey('propertyModelId') + '</font>',
                        tooltip: '跳转至验证产品属性配置表单',
                        componentCls: "btnOnlyIcon",
                        handler: function () {
                            var attributeVersionId = JSGetQueryString('attributeVersionId')
                            JSOpen({
                                id: 'CGPPlaceOrderpage',
                                url: path + "partials/product/VerifyProductAttributeConfigByAttrVersion.html" +
                                    "?productId=" + productId +
                                    '&access_token=' + Ext.util.Cookies.get('token') +
                                    '&attrVersion=' + attributeVersionId,
                                title: i18n.getKey('验证产品属性配置表单'),
                                refresh: true
                            })

                        }
                    },
                ],
                items: [
                    {
                        xtype: 'productinfovaluetemplate',
                        itemId: 'description',
                        name: 'description',
                        allowBlank: false,
                        bomId: me.bomId,
                        productId: productId,
                        materialId: materialId,
                        defaults: {
                            margin: '5 0',
                            minValue: 0,
                            maxValue: 255,
                            labelWidth: 70,
                            width: '100%',
                            labelAlign: 'left',
                            allowDecimals: false,
                        },
                    }
                ]
            }
        ]
        me.listeners = {
            afterrender: function (comp) {
                var errorstrickform = me.getComponent('errorstrickform'),
                    description = errorstrickform.getComponent('description');

                description.diySetValue(data?.description);
            }
        }
        me.callParent(arguments);

    },

})