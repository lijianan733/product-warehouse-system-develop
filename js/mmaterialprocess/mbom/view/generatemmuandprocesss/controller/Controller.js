/**
 * Created by nan on 2019/5/25.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.generatemmuandprocesss.controller.Controller', {
    /**
     *根据Sku属性生成sku产品
     * @param attributData Sku属性的值
     * @param configurableProductId可配置产品id
     */
    generateSkuProduct: function (attributData, configurableProductId) {
        var skuProduct = null;
        Ext.Ajax.request({
            //url: adminPath + 'api/products/' + configurableProductId + '/generateSkuProduct',
            url: adminPath + 'api/products/' + configurableProductId + '/skuProduct?context=PC',
            method: 'POST',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: attributData,
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    skuProduct = responseMessage.data;
                } else {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('生成sku产品失败'));
                }
            },
            failure: function (response) {
                Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('生成sku产品失败'));
            }
        })
        return skuProduct;
    },
    /**
     * 通过sku产品查找对应的smu物料
     * @param skuProductId
     */
    findSMUBySkuProduct: function (skuProductId) {
        var smu = null;
        Ext.Ajax.request({
            url: adminPath + 'api/products/' + skuProductId + '/material?isComplete=true',
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    smu = responseMessage.data;
                } else {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('查找smu物料失败'));
                }
            },
            failure: function (response) {
                Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('查找smu物料失败'));
            }
        })
        return smu;
    },
    /**
     * 生成MMU物料
     * @param data
     * @returns {*}
     */
    generateMMU: function (data, mmtId) {
        var me = this;
        var MMU = null;
        var catchEnv = [];
        var smtId = data.smu.parentMaterialType._id;
        Ext.Object.each(data.env, function (key, value) {
            if (key == 'Ink_Front') {
                catchEnv.push({
                    name: key,
                    type: 'string',
                    defaultValue: value
                })
            } else {
                catchEnv.push({
                    name: key,
                    type: 'number',
                    defaultValue: value
                })
            }
        });
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/envs/mmt/' + mmtId + '?smt=' + smtId,
            method: 'POST',
            //async: false,
            async: false,
            jsonData: catchEnv,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    MMU = responseMessage.data;
                } else {
                    MMU = false;
                    //Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('生成物料失败'));
                }
            },
            failure: function (response) {
                MMU = false;
                //Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('生成物料失败'));
            }
        });
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/smu?isFullData=true',
            method: 'POST',
            //async: false,
            async: false,
            jsonData: data,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    MMU = responseMessage.data;
                } else {
                    MMU = false;
                    //Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('生成物料失败'));
                }
            },
            failure: function (response) {
                MMU = false;
                //Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('生成物料失败'));
            }
        })
        return MMU;
    },
    /**
     * 生成工序
     * @param data
     * @returns {*}
     */
    generateProcess: function (data, mmtId) {
        var me = this;
        var process = null;
        var catchEnv = [];
        var smtId = data.smu.parentMaterialType._id;
        Ext.Object.each(data.env, function (key, value) {
            if (key == 'Ink_Front') {
                catchEnv.push({
                    name: key,
                    type: 'string',
                    defaultValue: value
                })
            } else {
                catchEnv.push({
                    name: key,
                    type: 'number',
                    defaultValue: value
                })
            }
        });
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/envs/mmt/' + mmtId + '?smt=' + smtId,
            method: 'POST',
            //async: false,
            async: false,
            jsonData: catchEnv,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {

                } else {
                    process = false;
                    //Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('生成物料失败'));
                }
            },
            failure: function (response) {
                process = false;
                //Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('生成物料失败'));
            }
        });
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/processrouting/smu?isFullData=true',
            method: 'POST',
            async: false,
            jsonData: data,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    process = responseMessage.data;
                } else {
                    process = false;
                    //Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('生成工序失败'));
                }
            },
            failure: function (response) {
                process = false;
                //Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('生成工序失败'));
            }
        })
        return process;
    },
    /**
     * 生成工序和mmu的按钮操作
     */
    generateMMUAndProcess: function (btn, configurableProductId, mmtId) {
        var controller = this;
        var tab = btn.ownerCt.ownerCt;
        var mask = new Ext.LoadMask(tab, {
            msg: "加载中..."
        });
        var isValid = true;
        var data = {};
        var skuAttributeFormValue = null;
        for (var i = 0; i < tab.items.items.length; i++) {
            var item = tab.items.items[i];
            if (item.isValid()) {
                if (item.itemId == 'skuAttributeForm') {//发送请求生成sku产品
                    skuAttributeFormValue = item.getValue();
                } else {
                    data = Ext.Object.merge(data, item.getValue());
                }
            } else {
                tab.setActiveTab(item);
                isValid = false;
                break;
            }
        }
        Ext.Object.each(data.env,function (key,value) {
            if(key != 'Ink_Front'){
                data.env[key] = parseFloat(value);
            }
        });
        data.orderQty = data.env.orderQty;
        delete data.env.orderQty;
        if (Ext.isArray(data.env.Ink_Front)) {
            data.env.Ink_Front = data.env.Ink_Front.join(',');
        }
        data.printing = JSON.parse(data.printing);
        if (isValid) {
            mask.show();
            console.log(data);
            setTimeout(function () {
                var MMU = null;
                var process = null;
                var localAttributeOptionStore = null;
                var processField = null;
                var MMUField = null;
                var skuProduct = controller.generateSkuProduct(skuAttributeFormValue, configurableProductId);
                if (skuProduct) {
                    data.smu = controller.findSMUBySkuProduct(skuProduct.id);
                }
                if (data.smu) {
                    MMU = controller.generateMMU(data, mmtId);
                    if (MMU) {
                        process = controller.generateProcess(data, mmtId);
                    }
                    if (MMU) {
                        MMUField = {
                            xtype: 'container',
                            layout: {
                                type: 'hbox'
                            },
                            width: 400,
                            items: [
                                {
                                    xtype: 'displayfield',
                                    fieldLabel: i18n.getKey('生成MMU结果'),
                                    value: MMU.name + '(' + MMU._id + ')'
                                }, {
                                    xtype: 'button',
                                    text: i18n.getKey('check') + i18n.getKey('detail'),
                                    handler: function (view) {

                                        JSOpen({
                                            id: 'mbom_material' + '_edit',
                                            url: path + "partials/mmaterialprocess/mbom/edit.html?materialId=" + MMU._id + '&isOnly=true' ,
                                            title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + MMU._id + ')',
                                            refresh: true
                                        });
                                        /*JSOpen({
                                            id: 'mbom_bomtree',
                                            url: path + "partials/mmaterialprocess/mbom/bomtree.html?materialId=" + MMU._id + '&materialName=' + MMU.name + '&type=' + 'MaterialSpu',
                                            title: i18n.getKey('produce') + i18n.getKey('bomTree') + '(' + MMU._id + ')',
                                            refresh: true
                                        })*/
                                    }
                                }
                            ]

                        };
                        /*MMUField = {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey('生成MMU结果'),
                            value: '成功,' + MMU.name + '(' + MMU._id + ')'
                        }*/
                    } else {
                        MMUField = {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey('生成MMU结果'),
                            value: "<font color='red'>" + '失败' + "</font>"
                        }
                    }
                    if (process) {
                        localAttributeOptionStore = Ext.create('Ext.data.Store', {
                            fields: [
                                'name', '_id',
                                'idReference',
                                'clazz'
                            ],
                            data: process
                        });
                        processField = {
                            xtype: 'gridfield',
                            fieldLabel: i18n.getKey('生成工序结果'),
                            //value: MMU._id || '生成物料失败',
                            gridConfig: {
                                viewConfig: {
                                    enableTextSelection: true
                                },
                                store: localAttributeOptionStore,
                                height: 500,
                                width: 600,
                                columns: [
                                    {
                                        xtype: 'rownumberer'
                                    },
                                    {
                                        text: i18n.getKey('process'),
                                        sortable: false,
                                        dataIndex: 'idReference',
                                        flex: 1,
                                        renderer: function (value, metadata, record) {
                                            var name = record.get('name');
                                            var id = record.get('_id');
                                            metadata.tdAttr = 'data-qtip=' + value;
                                            return id + '(' + name + ')';
                                        }
                                    }, {
                                        xtype: 'componentcolumn',
                                        dataIndex: '_id',
                                        renderer: function (value, metadata, record) {
                                            var processId = value;
                                            metadata.tdAttr = 'data-qtip="' + i18n.getKey('check') + i18n.getKey('process') + '"';
                                            return {
                                                xtype: 'displayfield',
                                                value: '<a href="#" style="color: blue" >' + i18n.getKey('check') + i18n.getKey('process') + '</a>',
                                                listeners: {
                                                    render: function (display) {
                                                        var a = display.el.dom.getElementsByTagName('a')[0];//获取到该html元素下的a元素
                                                        var ela = Ext.fly(a);
                                                        ela.on("click", function () {
                                                            JSOpen({
                                                                id: "process_check",
                                                                url: path + 'partials/mmaterialprocess/processes/edit.html?id=' + processId+'&isOnly=true',
                                                                title: i18n.getKey('check')+i18n.getKey('process')+'('+processId+')',
                                                                refresh: true
                                                            });

                                                        });
                                                    }
                                                }
                                            }
                                        }
                                    }
                                ]
                            }
                        };
                    } else {
                        processField = {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey('生成工序结果'),
                            value: "<font color='red'>" + '失败' + "</font>"
                        }
                    }
                }
                var showResultWin = Ext.create('Ext.window.Window', {
                    title: i18n.getKey('请求结果'),
                    minHeight: 150,
                    minWidth: 300,
                    modal: true,
                    width: 850,
                    height: 700,
                    layout: 'vbox',
                    defaults: {
                        padding: '10 20 10 20'
                    },
                    items: [
                        MMUField,
                        processField
                    ]
                });
                showResultWin.show();
                mask.hide();
                console.log(data);
            }, 300);
        }
    }
});
