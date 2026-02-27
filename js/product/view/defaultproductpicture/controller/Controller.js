/**
 * @Description:
 * @author nan
 * @date 2025/4/1
 */

Ext.define('CGP.product.view.defaultproductpicture.controller.Controller', {
    /**
     * 获取产品媒体图列表
     * @param productId
     */
    getMediaInfo: function (productId) {
        var result = [];
        var url = adminPath + 'api/productMedias?productId=' + productId;
        JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    result = responseText.data;
                }
            }
        }, true);
        return result;
    },
    /**
     * 获取默认媒体图决策配置
     */
    getProductDefaultMediaConfig: function (productId, attributeVersionId) {
        var result = null;
        var url = adminPath + `api/product-image-config?productId=${productId}&versionedAttributeId=${attributeVersionId}`;
        JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    result = responseText.data;
                }
            }
        }, true);
        return result;
    },
    testConfig: function (data) {
        var win = Ext.create('Ext.window.Window', {
            title: '测试',
            modal: true,
            constrain: true,
            layout: 'fit',
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        width: 450,
                        margin: '5 25'
                    },
                    items: [
                        {
                            xtype: 'hiddenfield',
                            value: data._id,
                            name: 'configId'
                        },
                        {
                            xtype: 'combo',
                            emptyText: 'PropertyModelId',
                            name: 'propertyModelId',
                            fieldLabel: 'propertyModelId',
                            itemId: 'propertyModelId',
                            allowBlank: false,
                            haveReset: true,
                            autoSelect: false,
                            forceSelection: false,
                            growToLongestValue: false,
                            queryCaching: false,
                            queryMode: 'local',
                            valueField: 'value',
                            displayField: 'display',
                            store: {
                                xtype: 'store',
                                data: [],
                                fields: [
                                    'value', 'display'
                                ]
                            },
                            listeners: {
                                afterrender: function () {
                                    var arr = [];
                                    var str = Ext.util.Cookies.get('propertyModelId');
                                    if (str) {
                                        arr = Ext.JSON.decode(str);
                                        var newArr = arr.map(function (item) {
                                            return {
                                                value: item,
                                                display: item
                                            };
                                        })
                                        arr = newArr;
                                    }
                                    this.store.proxy.data = arr;
                                    this.store.load();
                                },
                            }
                        },
                        {
                            xtype: 'displayfield',
                            itemId: 'info',
                            name: 'info',
                            hidden: true,
                            fieldLabel: '测试结果'
                        },
                        {
                            xtype: 'uxfieldcontainer',
                            name: 'result',
                            itemId: 'result',
                            fieldLabel: '测试结果',
                            labelAlign: 'left',
                            hidden: true,
                            items: [
                                {
                                    xtype: 'imagedisplayfield',
                                    maxHeight: 150,
                                    name: 'image',
                                    itemId: 'image',
                                    width: 150,
                                    style: 'cursor: pointer',
                                    title: i18n.getKey('查看图片'),
                                },
                            ]
                        },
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
                            var data = form.getValues();
                            var str = Ext.util.Cookies.get('propertyModelId');
                            var arr = (str ? Ext.JSON.decode(str) : []);
                            arr.indexOf(data.propertyModelId) == -1 ? arr.push(data.propertyModelId + '') : null;
                            Ext.util.Cookies.set('propertyModelId', Ext.JSON.encode(arr));
                            var url = adminPath + `api/product-image-config/test?productImageConfigId=${data.configId}&propertyModelId=${data.propertyModelId}`;
                            JSAjaxRequest(url, 'POST', true, null, false, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        win.down('[itemId=result]').show();
                                        if (responseText.data) {
                                            form.down('[itemId=image]').setSrc(imageServer + responseText.data.name);
                                            form.down('[itemId=result]').show();
                                            win.down('[itemId=info]').hide();
                                        } else {
                                            form.down('[itemId=result]').hide();
                                            win.down('[itemId=info]').show();
                                            form.down('[itemId=info]').setValue('<font color="red" style="font-weight: bold">无默认媒体图</font>');
                                        }
                                    }
                                }
                            }, true);
                        }
                    }
                }
            }
        });
        win.show();
    }
});
