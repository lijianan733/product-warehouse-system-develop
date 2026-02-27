/**
 * @author xiu
 * @date 2022/9/26
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productweightconfig.view.WeightConfigItem'
])
Ext.define('CGP.product.view.productweightconfig.controller.Controller', {
    /**
     * 请求方式
     * @param requestType 请求类型
     * @param data 请求体
     * @param id 请求id ?
     * @param param GET请求参数 ?
     */
    productWeightConfigsRequest: function (requestType, data, id, param) {
        var requestData, newId, newParam,
            url = adminPath + 'api/productweightconfigs';
        // DELETE 与 PUT请求需要在url上加/id
        if (requestType === 'DELETE' || requestType === 'PUT') {
            newId = '/' + id;
            url += newId;
        }
        // GET请求时需要确实有传参
        if (requestType === 'GET' && param) {
            newParam = '?' + 'page=1&limit=25' + param;
            url += newParam;
        }
        JSAjaxRequestForAttributeVersion(url, requestType, false, data, newId ? null : false, function (require, success, response) {
            var response = Ext.JSON.decode(response.responseText);
            if (response.success) {
                requestData = response.data;
            }
        });
        return requestData;
    },

    /**
     * 创建 weightconfigitem
     * @param data setValue需要的数据
     * @param product 产品信息
     * @param type 重量类型
     * @param panel 渲染位置
     * @param contentData DTO组件需要的信息
     */
    createWeightConfigItem: function (data, product, type, panel, contentData) {
        var method = this;
        var uxFieldSet = Ext.create('CGP.product.view.productweightconfig.view.WeightConfigItem', {
            title: '<font color="green">' + i18n.getKey(type) + '</font>',
            itemId: type,
            type: type,
            productId: product.id,
            extraButtons: {
                extraBtn1: {
                    xtype: 'button',
                    ui: 'default-toolbar-small',
                    text: '<font color=red>' + i18n.getKey('save') + '</font>',
                    iconCls: 'icon_save',
                    margin: '0 0 0 10',
                    handler: function (btn) {
                        var me = btn.ownerCt.ownerCt;
                        if (me.isValid()) {
                            var data = me.getValue();
                            var id = data['_id'];
                            data['product'] = product;
                            var conditionController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                contextStore: Ext.data.StoreManager.get('contextStore')
                            });
                            var controller = conditionController.builderController(data.valueDto);
                            data.value = controller.generate();
                            console.log(data.value);
                            /*conditionController.contextStore = Ext.data.StoreManager.get('contextStore');
                            data.value = conditionController.transform(data.valueDto);*/
                            var requestData = method.productWeightConfigsRequest('PUT', data, id);
                            me.setTitle('<font color="green">' + i18n.getKey(me.itemId) + '</font>');
                        }
                    }
                },
            },
            legendItemConfig: {
                disabledBtn: {
                    isUsable: true,
                    hidden: true,
                    disabled: true,
                },
                deleteBtn: {
                    hidden: false,
                    disabled: false,
                    handler: function (btn) {
                        var me = btn.ownerCt.ownerCt;
                        var data = me.getValue();
                        var id = data['_id'];
                        Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                            if (selector == 'yes') {
                                var item = btn.ownerCt.ownerCt;
                                var container = item.ownerCt;
                                container.remove(item);
                                method.productWeightConfigsRequest('DELETE', null, id);
                            }
                        })
                    }
                }
            },
            contentData: contentData,
            listeners: {
                afterrender: function () {
                    uxFieldSet.setValue(data);
                }
            }
        });
        panel.add(uxFieldSet);

    },

    /**
     * 创建 window
     * @param btn 按钮信息
     * @param panel 渲染位置
     * @param product 产品信息
     * @param contentData DTO组件需要的信息
     */
    createWin: function (btn, panel, product, contentData) {
        var method = this;
        var type = btn.name;
        var title = i18n.getKey('add') + '_' + i18n.getKey(type);
        Ext.create('Ext.window.Window', {
            title: title,
            modal: true,
            autoScroll: true,
            layout: 'fit',
            items: {
                xtype: 'weightconfigitem',
                name: 'form',
                itemId: 'form',
                border: 0,
                isWindow: true,
                type: type,
                productId: product.id,
                contentData: contentData,
            },
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var requestData;
                        var win = btn.ownerCt.ownerCt;
                        var form = win.getComponent('form');
                        if (form.isValid()) {
                            var data = form.getValue();
                            data.product = product;
                            var conditionController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                contextStore: Ext.data.StoreManager.get('contextStore')
                            });
                            var controller = conditionController.builderController(data.valueDto);
                            data.value = controller.generate();
                            requestData = method.productWeightConfigsRequest('POST', data);
                            method.createWeightConfigItem(requestData, product, type, panel, contentData);
                            win.close();
                        }
                    }
                }
            }
        }).show();
    },

    getQuery: function (url) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText.data.content || responseText.data;
                }
            }
        })
        return data;
    },
})