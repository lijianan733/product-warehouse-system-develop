/**
 * @author nan
 * @date 2025/7/22
 * @description TODO
 */
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.mmvt.controller.Controller', {
    /**
     * 如果不存在，就新建，一条记录，存在就返回数据
     */
    getOverRideConfig: function (productConfigDesignId, mmvtId, materialPath) {
        var controller = this;
        var result = '';
        result = controller.getConfig(productConfigDesignId, mmvtId, materialPath);
        if (Ext.Object.isEmpty(result)) {
            result = controller.createConfig(productConfigDesignId, mmvtId, materialPath);
        }
        return result;
    },
    getConfig: function (productConfigDesignId, mmvtId, materialPath) {
        var result = '';
        var url = adminPath + 'api/materialMvOverrideConfigs' +
            '?page=1&start=0&limit=25' +
            '&filter=' + Ext.JSON.encode(
                [{
                    name: 'materialPath',
                    value: materialPath,
                    type: 'string'
                }, {
                    name: 'productConfigDesignId',
                    value: Number(productConfigDesignId),
                    type: 'number'
                }, {
                    name: 'mmvtId',
                    value: mmvtId,
                    type: 'string'
                }]);
        JSAjaxRequest(url, "GET", false, null, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    result = responseText?.data?.content[0];
                }
            }
        }, true);
        return result;
    },
    createConfig: function (productConfigDesignId, mmvtId, materialPath) {
        var result = '';
        var jsonData = {
            clazz: 'com.qpp.cgp.domain.bom.MaterialMvOverrideConfig',
            productConfigDesignId: productConfigDesignId,
            mmvtId: mmvtId,
            materialPath: materialPath,
            overrideConfigKeys: []//PMVTTemplateConfig PCSProcessConfig
        };
        var url = adminPath + 'api/materialMvOverrideConfigs';
        JSAjaxRequest(url, "POST", false, jsonData, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    result = responseText?.data;
                }
            }
        }, true);
        return result;
    },
    updateConfig: function (data, callback) {
        var url = adminPath + 'api/materialMvOverrideConfigs/' + data._id;
        JSAjaxRequest(url, "PUT", true, data, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    callback ? callback() : null;
                }
            }
        }, true);
    },
    /**
     *
     * 启用和禁用覆写配置
     */
    enableOverrideConfig: function (productConfigDesignId, mmvtId, materialPath) {
        var controller = this;
        var configData = controller.getOverRideConfig(productConfigDesignId, mmvtId, materialPath);
        if (configData) {
            var overrideConfigKeys = configData.overrideConfigKeys;
            var win = Ext.create('Ext.window.Window', {
                title: 'MMVT覆写配置启用管理',
                modal: true,
                constrain: true,
                layout: 'fit',
                items: [
                    {
                        xtype: 'errorstrickform',
                        itemId: 'form',
                        layout: {
                            type: 'vbox',
                            align: 'middle',
                            pack: 'center'
                        },
                        defaults: {
                            flex: 1,
                            width: 350,
                            labelAlign: 'right',
                            margin: '5 25'
                        },
                        items: [
                            {
                                xtype: 'uxfieldcontainer',
                                fieldLabel: '覆写模板配置',
                                defaults: {},
                                itemId: 'PMVTTemplateConfig',
                                name: 'PMVTTemplateConfig',
                                layout: 'hbox',
                                diyGetValue: function () {
                                    var me = this;
                                    return me.getComponent('togglebutton').getValue();
                                },
                                diySetValue: function (data) {
                                    var me = this;
                                    var btn = me.getComponent('togglebutton');
                                    if (data == btn.value) {

                                    } else {
                                        btn.clickFun();
                                    }
                                },
                                listeners: {
                                    afterrender: function () {
                                        var me = this;
                                        me.diySetValue(Ext.Array.contains(overrideConfigKeys, 'PMVTTemplateConfig'));
                                    }
                                },
                                items: [
                                    {
                                        xtype: 'togglebutton',
                                        itemId: 'togglebutton',
                                        clickFun: function () {
                                            var me = this;
                                            me.setValueAndImage();
                                            var info = me.ownerCt.getComponent('info');
                                            if (me.value == true) {
                                                info.setValue('<font color="green" style="font-weight: bold">启用</font>')
                                            } else {
                                                info.setValue('<font color="red" style="font-weight: bold">禁用</font>')
                                            }
                                        }
                                    },

                                    {
                                        xtype: 'displayfield',
                                        itemId: 'info',
                                        value: '<font color="red" style="font-weight: bold">禁用</font>'
                                    }
                                ]
                            },
                            {
                                xtype: 'uxfieldcontainer',
                                fieldLabel: '覆写PCS预处理',
                                defaults: {},
                                itemId: 'PCSProcessConfig',
                                name: 'PCSProcessConfig',
                                layout: 'hbox',
                                diyGetValue: function () {
                                    var me = this;
                                    return me.getComponent('togglebutton').getValue();
                                },
                                diySetValue: function (data) {
                                    var me = this;
                                    var btn = me.getComponent('togglebutton');
                                    if (data == btn.value) {

                                    } else {
                                        btn.clickFun();
                                    }
                                },
                                listeners: {
                                    afterrender: function () {
                                        var me = this;
                                        me.diySetValue(Ext.Array.contains(overrideConfigKeys, 'PCSProcessConfig'));
                                    }
                                },
                                items: [
                                    {
                                        xtype: 'togglebutton',
                                        itemId: 'togglebutton',
                                        clickFun: function () {
                                            var me = this;
                                            me.setValueAndImage();
                                            var info = me.ownerCt.getComponent('info');
                                            if (me.value == true) {
                                                info.setValue('<font color="green" style="font-weight: bold">启用</font>')
                                            } else {
                                                info.setValue('<font color="red" style="font-weight: bold">禁用</font>')
                                            }
                                        },
                                    },
                                    {
                                        xtype: 'displayfield',
                                        itemId: 'info',
                                        value: '<font color="red" style="font-weight: bold">禁用</font>'
                                    }
                                ]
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
                            var data = form.getValue();
                            var jsonData = configData;
                            jsonData.overrideConfigKeys = [];
                            for (var i in data) {
                                if (data[i]) {
                                    jsonData.overrideConfigKeys.push(i);
                                }
                            }
                            controller.updateConfig(jsonData, function () {
                                console.log(data);
                                win.close();
                            });
                        }
                    }
                }
            });
            win.show();
        }
    }

})
