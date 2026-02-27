/**
 *             name: 'produceMonitorFullPathPoints',//生产监控点
 *             name: 'ecommerceMonitorPoints'//销售监控点
 */
Ext.define("CGP.mmaterialprocess.mbom.view.monitorpointconfig.main", {
    extend: "Ext.tab.Panel",
    requires: ['CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.config.Config'],
    region: 'center',
    itemId: 'monitorManager',
    activeTab: 0,
    defaults: {
        bodyPadding: 10
    },
    initComponent: function () {
        var me = this;
        me.title = false;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.monitorpointconfig.controller.Controller');
        me.mmtId = JSGetQueryString('id');
        var mUrl = mBomApiPath + "api/eds/mmMonitorPointConfigs" +
            "?filter=" + encodeURI('[{"name":"mmId","value":"' + me.mmtId + '","type":"string"}]');
        var monitorStore = Ext.create("CGP.mmaterialprocess.mbom.view.monitorpointconfig.store.MonitorPointConfigStore", {
            proxy: {
                type: 'uxrest',
                url: mUrl,
                reader: {
                    type: 'json',
                    root: 'data.content'
                }
            }
        });
        var monitorPointConfigModel = Ext.create('CGP.mmaterialprocess.mbom.view.monitorpointconfig.model.MonitorPointConfigModel');
        if (!monitorPointConfigModel.get('mmId')) {
            monitorPointConfigModel.set('mmId', me.mmtId);
            monitorPointConfigModel.set('clazz', 'com.qpp.qris.eds.domain.monitorpoint.MMMonitorPointConfig');
        }
        var mmtSubTree = Ext.create("CGP.mmaterialprocess.mbom.view.monitorpointconfig.MonitorPointBomTree", {
            materialId: me.mmtId,
            monitorConfig: monitorPointConfigModel,
            rootName: JSGetQueryString('rootName')
        });
        var produceTree = Ext.create("CGP.mmaterialprocess.mbom.view.monitorpointconfig.ProduceMonitorTree", {
            materialId: me.mmtId,
            monitorConfig: monitorPointConfigModel,
            rootName: JSGetQueryString('rootName')
        });

        //me.mmtSubTree = mmtSubTree;
        me.tbar = [
            {
                itemId: 'btnSave',
                text: '<font color="red">' + i18n.getKey('save') + '</font>',
                iconCls: 'icon_save',
                xtype: 'button',
                handler: function (btn) {
                    if ((monitorPointConfigModel.get('produceMonitorFullPathPoints').length > 0)
                        || (monitorPointConfigModel.get('ecommerceMonitorPoints').length > 0)) {
                        var mask = me.setLoading();
                        var result = me.items.items[0].getValue(true);
                        console.log(result);
                        controller.save(monitorPointConfigModel, mask, btn);
                    } else {
                        Ext.Msg.alert({title: 'Error', msg: "MonitorPointsConfig is Empty configuration"});
                        return false;
                    }

                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('expandAll'),
                iconCls: 'icon_expandAll',
                count: 0,
                handler: function (btn) {
                    var tab = btn.ownerCt.ownerCt;
                    var treepanel = tab.getActiveTab();
                    if (btn.count % 2 == 0) {
                        treepanel.expandAll();
                        btn.setText(i18n.getKey('collapseAll'));
                        btn.setIconCls('icon_collapseAll');
                    } else {
                        treepanel.collapseAll();
                        btn.setText(i18n.getKey('expandAll'));
                        btn.setIconCls('icon_expandAll');
                    }
                    btn.count++;
                }
            },
            '->',
            {
                xtype: 'triggerfield',
                trigger1Cls: Ext.baseCSSPrefix + 'form-clear-trigger',
                trigger2Cls: Ext.baseCSSPrefix + 'form-search-trigger',
                emptyText: '物料id查询',
                itemId: 'search',
                aimRecord: null,//记录目标record
                onTrigger1Click: function () {
                    var me = this;
                    var tab = me.ownerCt.ownerCt;
                    var currentPanel = tab.getActiveTab();
                    var view = currentPanel.getView();
                    var tds = view.el.query('td');
                    me.aimRecord = [];
                    me.setValue();
                    tds.map(function (item) {
                        var el = Ext.fly(item);
                        el.removeCls('markRow');
                    })

                },
                onTrigger2Click: function () {
                    var me = this;
                    var tab = me.ownerCt.ownerCt;
                    var jsonPath = me.getValue();
                    me.aimRecord = [];
                    if (jsonPath) {
                        var url = mBomApiPath + `api/eds/mmpaths/full/mmtid/${tab.mmtId}`;
                        var jsonData = [{
                            "jsonPathStr": `$..[?(@._id=='${jsonPath}')]`,
                            "blackNodes": [],
                            "keyNodes": []
                        }];
                        JSAjaxRequest(url, 'POST', true, jsonData, false, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                if (responseText.success) {
                                    var paths = responseText.data || [];
                                    console.log(paths);
                                    var currentPanel = tab.getActiveTab();
                                    paths.map(function (item) {
                                        currentPanel.expandPath("," + item.substring(0, item.lastIndexOf(',')), 'id', ',', function (success, record) {
                                            setTimeout(function () {
                                                var record = currentPanel.store.getNodeById(item.replaceAll(',', '-'))
                                                me.aimRecord.push(record);
                                                var tr = currentPanel.getView().getNodeByRecord(record);
                                                var el = Ext.fly(tr);
                                                el.child('td').addCls('markRow');
                                            }, 100)
                                        });
                                    });
                                }
                            }

                        }, true);
                    }
                },
                listeners: {
                    afterrender: function () {
                        var me = this;
                        this.keyNav = Ext.create('Ext.util.KeyNav', me.el, {
                            enter: function () {
                                me.onTrigger2Click();
                            }, scope: this
                        });
                    }
                }
            },
            {
                xtype: 'button',
                text: '选中查询结果',
                itemId: 'select',
                handler: function (btn) {
                    var me = this;
                    var toolbar = me.ownerCt;
                    var tab = toolbar.ownerCt;
                    var currentPanel = tab.getActiveTab();
                    var view = currentPanel.getView();
                    var search = toolbar.getComponent('search');
                    var aimRecord = search.aimRecord;
                    if (aimRecord) {
                        aimRecord.map(function (item) {
                            if (!Ext.isEmpty(item.get('checked'))) {
                                item.set('checked', true);
                                view.fireEvent('checkchange', item, true);
                            }
                        })
                    }
                }
            }
        ];
        me.items = [produceTree, mmtSubTree];

        me.callParent(arguments);
        if (!Ext.isEmpty(me.mmtId)) {
            monitorStore.load(function (records, operation, success) {
                if (success && records.length > 0) {
                    monitorPointConfigModel.data = records[0].data;
                    var produceMonitors = null;
                    if (!Ext.isEmpty(monitorPointConfigModel)) {
                        produceMonitors = monitorPointConfigModel.get('produceMonitorFullPathPoints');
                    }
                    if (Ext.Array.contains(produceMonitors, me.mmtId)) {
                        produceTree.store.tree.root.set('checked', true);
                    }
                    Ext.each(produceMonitors, function (item) {
                        produceTree.expandPath("," + item.substring(0, item.lastIndexOf(',')), 'id', ',');
                    });

                }
            });
        }
        me.on('tabchange', function (tab, newTab) {
            console.log('xxx');
            var toolbar = me.getDockedItems('toolbar[dock="top"]')[0];
            var select = toolbar.getComponent('select');
            select.setVisible(newTab.itemId == 'produceTree');
        })
    },
    getValue: function () {
        var me = this;
        var data = {};
        var fullMmtPath = me.mmtSubTree.getValue(true);
        var smtPath = me.smtSubTree.getValue(false);
        data.fullMmtPath = fullMmtPath;
        data.smtPath = smtPath;
        data.mmtPath = [];
        Ext.Array.each(fullMmtPath, function (item) {
            data.mmtPath.push(me.mmtSubTree.getSimplePath(item));
        });
        if (Ext.isEmpty(fullMmtPath) || Ext.isEmpty(smtPath)) {
            return false;
        }
        return data;
    },
    setValue: function (data) {
        var me = this;
        me.mmtSubTree.selectNode(data.fullMmtPath);
        me.mmtSubTree.data = data;
        me.smtSubTree.selectNode(data.smtPath);
    }
});
