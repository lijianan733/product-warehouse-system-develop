Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.MmtBomTree", {
    extend: "Ext.panel.Panel",
    /*
        requires: ['CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.config.Config'],
    */
    //region: 'center',
    //width: '90%',
    //minHeight: 600,
    bodyPadding: 10,
    layout: {
        type: 'vbox'
    },
    autoScroll: true,
    initComponent: function () {
        var me = this;
        me.title = false;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.controller.Controller');
        var jsonPathEdit = {
            xtype: 'textarea',
            width: 600,
            itemId: 'jsonPathEdit',
            fieldLabel: i18n.getKey('jsonPath'),
            name: 'jsonPath',
            allowBlank: false
        };
        var valueExFilter = {
            xtype: 'valueexfield',
            name: 'condition',
            itemId: 'valueExFilter',
            fieldLabel: i18n.getKey('condition') + i18n.getKey('筛选'),
            allowBlank: true,
            commonPartFieldConfig: {
                uxTextareaContextData: false,
                defaultValueConfig: {
                    type: 'Array',
                    clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                    typeSetReadOnly: true,
                    clazzSetReadOnly: true
                }
            }
        };
        var whiteNodeEdit = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.WhiteNodesPanel', {
            resultTitle: 'whiteNodes',
            itemId: 'whiteNodeEdit',
            clazz: 'com.qpp.qris.eds.domain.relationship.KeyNodeFilter'
        });
        var blackNodeEdit = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.WhiteNodesPanel', {
            resultTitle: 'blackNodes',
            itemId: 'blackNodeEdit',
            clazz: 'com.qpp.qris.eds.domain.relationship.BlackNodeFilter'
        });
        //me.mmtId = me.data.mmtId;
        var mmtStore = Ext.create('CGP.mmaterialprocess.mbom.view.bomtree.store.CompleteBom', {
            proxy: {
                type: 'treerest',
                url: mBomApiPath + 'api/eds/materials/' + me.mmtId + '/competedTree/children',
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                reader: {
                    type: 'json',
                    root: 'data'
                }
            },
            root: {
                _id: me.mmtId,
                name: 'root',
                clazz: 'com.qpp.qris.eds.domain.material.MMType',
                type: 'MaterialType',
                checked: false,
                icon: '../../../mbom/icon/M1.png'
            }
        });
        var mmtSubTree = Ext.create("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.BomTree", {
            store: mmtStore,
            materialId: me.mmtId,
            width: '100%',
            margin: '25 0 0 0',
            tbar: [{
                xtype: 'button',
                text: i18n.getKey('查看筛选节点'),
                tooltip: '查看白名单、黑名单过滤后的节点。',
                handler: function (btn) {
                    var filterData = me.getFilterData();
                    var mask = mmtSubTree.setLoading();
                    mmtStore.proxy.url = mBomApiPath + 'api/eds/materials/' + me.mmtId + '/competedTree/children?_id=' + me.mmtId
                    mmtStore.load();
                    Ext.Ajax.request({
                        url: mBomApiPath + 'api/eds/mmpaths/full/mmtid/' + me.mmtId,
                        method: 'POST',
                        headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                        jsonData: filterData,
                        success: function (res) {
                            var responseMessage = Ext.JSON.decode(res.responseText);
                            var data = responseMessage.data;
                            if (responseMessage.success) {
                                mask.hide();
                                mmtSubTree.selectNode(data);
                            } else {
                                mask.hide();
                                Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                            }
                        },
                        failure: function (resp) {
                            mask.hide();
                            var response = Ext.JSON.decode(resp.responseText);
                            Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                        }
                    });
                }
            }],
            rootVisible: true,
            bomName: '生产物料结构',
            selModel: {
                checkModel: 'multiple',
                mode: 'MULTI'
            },
            bomType: 'mm',
            itemId: 'mmtBomTree'
        });
        me.mmtSubTree = mmtSubTree;
        me.items = [jsonPathEdit, valueExFilter, whiteNodeEdit, blackNodeEdit, mmtSubTree];
        me.listeners = {
            afterrender: function (comp) {
                me.jsonPathEdit = me.getComponent('jsonPathEdit');
                me.valueExFilter = me.getComponent('valueExFilter');
                me.blackNodeEdit = me.getComponent('blackNodeEdit');
                me.whiteNodeEdit = me.getComponent('whiteNodeEdit');
                if (!Ext.isEmpty(me.recordData)) {
                    me.setValue(me.recordData)
                }
            }
        };
        me.callParent(arguments);
    },
    getValue: function () {
        var me = this;

        var jsonPaths = me.jsonPathEdit.getValue();
        var expression = {
            clazz: 'com.qpp.qris.eds.domain.relationship.PathExpressionFilter',
            expression: me.valueExFilter.getValue()
        };
        var blackNodeFilter = me.blackNodeEdit.getValue();
        var whiteNodeFilter = me.whiteNodeEdit.getValue();
        var pathFilters = [];
        if (Ext.isEmpty(me.valueExFilter.getValue())) {
            pathFilters = [blackNodeFilter, whiteNodeFilter];
        } else {
            pathFilters = [expression, blackNodeFilter, whiteNodeFilter];
        }
        var data = {
            paths: {path: jsonPaths, type: 'Array', clazz: 'com.qpp.cgp.value.JsonPathValue'},
            pathFilters: pathFilters
        };
        return data;
    },
    getFilterData: function () {
        var me = this;
        var jsonPaths = me.jsonPathEdit.getValue();
        var blackNodeFilter = me.blackNodeEdit.getValue();
        var whiteNodeFilter = me.whiteNodeEdit.getValue();
        var resultData = [];
        var blackNodes = [];
        var keyNodes = [];
        Ext.Array.each(blackNodeFilter.mbiNodes, function (mbiNode) {
            blackNodes.push(mbiNode);
        });
        Ext.Array.each(blackNodeFilter.mmNodes, function (mmNode) {
            blackNodes.push(mmNode);
        });
        Ext.Array.each(whiteNodeFilter.mbiNodes, function (mbiNode) {
            keyNodes.push(mbiNode);
        });
        Ext.Array.each(whiteNodeFilter.mmNodes, function (mmNode) {
            keyNodes.push(mmNode);
        });
        var filterData = {
            jsonPathStr: jsonPaths,
            blackNodes: blackNodes,
            keyNodes: keyNodes
        };
        resultData[0] = filterData;
        return resultData;
    },
    setValue: function (data) {
        var me = this;
        me.jsonPathEdit.setValue(data.paths.path);
        Ext.Array.each(data.pathFilters, function (pathFilter) {
            if (pathFilter.clazz == 'com.qpp.qris.eds.domain.relationship.BlackNodeFilter') {
                me.blackNodeEdit.setValue(pathFilter);
            } else if (pathFilter.clazz == 'com.qpp.qris.eds.domain.relationship.KeyNodeFilter') {
                me.whiteNodeEdit.setValue(pathFilter);
            } else if (pathFilter.clazz == 'com.qpp.qris.eds.domain.relationship.PathExpressionFilter') {
                me.valueExFilter.setValue(pathFilter);
            }
        })
    }
});
