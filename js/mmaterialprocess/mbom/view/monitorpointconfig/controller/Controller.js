Ext.syncRequire(['']);
Ext.define("CGP.mmaterialprocess.mbom.view.monitorpointconfig.controller.Controller", {

    openMonitorView: function (materialPath, ecomonitor) {
        var tabs = ecomonitor.ownerCt;
        var monitorViewTree = Ext.create("CGP.mmaterialprocess.mbom.view.monitorpointconfig.monitorpointview", {
            ecomMaterialPath: materialPath,
            monitorConfig: ecomonitor.monitorConfig,
            itemId: 'feedback',
            closable: true,
            rootName: ecomonitor.rootName
        });
        tabs.remove('feedback');
        tabs.add(monitorViewTree);
        tabs.setActiveTab(monitorViewTree.itemId);
    },
    openRtObject: function (materialPath, me, record, ecomNode) {
        Ext.create("CGP.mmaterialprocess.mbom.view.monitorpointconfig.editRtObject", {
            materialPath: materialPath,
            monitorPointView: me,
            rtObjectId: record.get('RtObjectId'),
            record: record,
            ecomNode: ecomNode
        }).show();
    },
    saveRtObject: function (btn, data, mask, record, ecomNode) {
        var method = "POST", url, me = this;
        url = mBomApiPath + 'api/rtObjects';
        if (data != null && data._id) {
            method = "PUT";
            url = url + "/" + data._id;
        }
        var editWind = btn.ownerCt.ownerCt;
        Ext.Ajax.request({
            url: url,
            method: method,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response, options) {
                var resp = Ext.JSON.decode(response.responseText);
                if (resp.success) {
                    mask.hide();
                    var id = resp.data._id;
                    var ecomMonitors = editWind.monitorPointView.monitorConfig.get('ecommerceMonitorPoints');
                    if (method == 'POST') {
                        var monitorPiont = {
                            "content": {
                                "_id": id,
                                "objectJSON": data.objectJSON,
                                "clazz": "com.qpp.cgp.domain.bom.runtime.RtObject"
                            },
                            materialFullPath: editWind.monitorPointView.ecomMaterialPath,
                            "materialPath": editWind.monitorPointView.getSimplePath(editWind.monitorPointView.ecomMaterialPath)
                        }
                        ecomMonitors.push(monitorPiont);
                        record.set('RtObjectId', id);
                    }
                    editWind.close();
                    //editWind.monitorPointView.store.reload();
                    var parentPageTree = editWind.monitorPointView;
                    me.reflashTree(parentPageTree, parentPageTree.ecomMaterialPath);
                } else {
                    mask.hide();
                    Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + resp.data.message)
                }
            },
            failure: function (response, options) {
                var object = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + object.data.message);
            },
            callback: function () {
                mask.hide();
            }
        });
    },
    reflashTree: function (tree, path) {
        //tree.store.reload();
        var targetPath = "," + path;
        tree.store.load({
            //node: parentNode,
            callback: function (records) {
                tree.expandPath(targetPath.substring(0, targetPath.lastIndexOf(',')), 'id', ',');
            }
        });
        //更新电商监控反馈点数量
        var configText = Ext.getDom(path), feedbacks = 0;
        var ecomMonitors = tree.monitorConfig.get('ecommerceMonitorPoints');
        var currMonitors = ecomMonitors.filter(function (item) {
            return item.materialPath == path;
        });
        if (currMonitors && currMonitors.length > 0) {
            feedbacks = currMonitors.length;
        }
        if (configText) {
            if (feedbacks > 0) {
                configText.innerHTML = i18n.getKey('already') + i18n.getKey('config') + "<" + feedbacks + ">";
            } else {
                configText.innerHTML = '';
            }
        }
    },
    deleteMonitorPointView: function (item) {
        var method = "DELETE", url;
        url = mBomApiPath + 'api/rtObjects/' + item.content._id;
        Ext.Ajax.request({
            url: url,
            method: method,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            failure: function (response, options) {
                var object = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + object.data.message);
            }
        });
    },
    //内存中删除监控查看点
    deleteRtObject: function (monitorConfig, item, view) {
        var me = this;
        if (!monitorConfig.delMonitorPoints) {
            monitorConfig.delMonitorPoints = [];
        }
        monitorConfig.delMonitorPoints.push(item);
        Ext.Array.remove(monitorConfig.get('ecommerceMonitorPoints'), item);
        me.reflashTree(view, view.ecomMaterialPath);
    },
    save: function (monitorConfig, mask, btn) {
        var method = "POST", url, me = this;
        var data = monitorConfig.getData();
        url = mBomApiPath + 'api/eds/mmMonitorPointConfigs';
        if (data != null && data._id != null && data._id != "") {
            method = "PUT";
            url = url + "/" + data._id;
        }
        //提交前删除被删除监控查看点
        if (monitorConfig.delMonitorPoints) {
            Ext.each(monitorConfig.delMonitorPoints, function (item) {
                me.deleteMonitorPointView(item);
            })
        }
        Ext.Ajax.request({
            url: url,
            method: method,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response, options) {
                var resp = Ext.JSON.decode(response.responseText);
                if (resp.success) {
                    if (mask) {
                        mask.hide();
                    }
                    Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveSuccess'), function () {
                        if (method == 'POST') {
                            monitorConfig.set('_id', resp.data._id);
                        }
                    });
                } else {
                    mask.hide();
                    Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + resp.data.message)
                }
            },
            failure: function (response, options) {
                var object = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('saveFailure') + object.data.message);
            },
            callback: function () {
                mask.hide();
            }
        });
    }
});