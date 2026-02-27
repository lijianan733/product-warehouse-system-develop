/**
 * Created by nan on 2018/7/4.
 * 扩展的treecombo，添加查询功能，向后台发送请求，得到查询目标路径,
 *
 */
Ext.define('Ext.ux.tree.UxTreeCombo', {
    extend: 'Ext.ux.TreeCombo',
    alias: 'widget.uxtreecombo',
    forceSelection: false,
    hideTopBar: false,//是否隐藏头部栏
    requestUrl: null,//默认的查询物流路径的地址
    requestParamName: [//查找类型的集合
        {
            name: '按id查找',
            value: '{name:"id",type:"int"}'
        },
        // {
        //     name: '按名称查找',
        //     value: '{name:"name",type:"string"}'
        // }
    ],
    doSearch: null,//自定义的查询方法
    doReset: null,//自定义的重置方法
    isHiddenRequestParamName: false,//是否隐藏选择查询字段combo
    isHiddenSearcher: false,//是否隐藏搜索框
    requestParamTriggerConfig: null,//查询搜索框的自定义配置
    //修改原有的取消父节点的选择时，会同时取消子节点的问题
    recursiveUnPush: function (node) {
        var me = this;
        me.removeIds(node);
    },
    checkParentNodes: function (node) {
        if (node == null) return;

        var me = this,
            checkedAll = true;


        node.eachChild(function (nodesingle) {
            var id = nodesingle.getId(),
                index = me.ids.indexOf('' + id);

            if (index == -1) checkedAll = false;
        });

        if (checkedAll == true) {
            /*
             me.addIds(node);
             */
            me.checkParentNodes(node.parentNode);
        } else {
            me.removeIds(node);
            me.checkParentNodes(node.parentNode);
        }
    },
    /**
     * 遍历当前加载出的树,查找出目标节点
     */
    findLocalTreeNodeById: function (treePanel, requestParamValue) {
        //该查找只能查找出第一个匹配数据
        var treePanel = treePanel;
        var research = requestParamValue.trim();
        if (research) {
            var store = treePanel.store;
            treePanel.expandAll();
            if (store.isLoading()) {//是否还在加载
                store.on('load', function (store) {
                    var rootRecord = store.getRootNode();
                    var selectRecordArray = [];
                    var selectMode = treePanel.getSelectionModel();
                    rootRecord.cascadeBy(function (node) {
                        if (node.getId().match(research)) {//模糊查找出所有匹配项
                            selectRecordArray.push((node))
                            treePanel.expandPath(node.getPath());
                        }
                    });
                    if (selectRecordArray.length > 0) {
                        selectMode.select(selectRecordArray);
                    } else {
                        Ext.Msg.alert(i18n.getKey('prompt'), '未查询到该id');
                    }
                }, this, {
                    single: true
                })
            } else {
                var rootRecord = store.getRootNode();
                var selectRecordArray = [];
                var selectMode = treePanel.getSelectionModel();
                rootRecord.cascadeBy(function (node) {
                    if (node.getId().match(research)) {//模糊查找出所有匹配项
                        selectRecordArray.push((node))
                        treePanel.expandPath(node.getPath());
                    }
                });
                if (selectRecordArray.length > 0) {
                    selectMode.select(selectRecordArray);
                } else {
                    Ext.Msg.alert(i18n.getKey('prompt'), '未查询到该id');
                }
            }
        }
    },
    findNodeById: function () {

    },
    findNodeByName: function () {

    },
    searchNode: function (type) {

    },
    //处理加载子节点时，判断是否是已经选中的节点
    setValue: function (valueInit) {
        if (typeof valueInit == 'undefined') return;
        var me = this,
            tree = this.tree,
            values = [],
            valueFin = [];
        //当需要的值是object的集合时
        if (!Ext.isEmpty(me.isObj) && me.isObj == true) {
            me.value = [];
            Ext.Array.each(valueInit, function (record) {
                if (Ext.isObject(record)) {
                    values.push(record._id);
                } else {
                    values = valueInit.split(',');
                }
            })
        } else {
            values = (Ext.isEmpty(valueInit)) ? [] : valueInit.split(',')
        }

        inputEl = me.inputEl;
        if (tree.store.isLoading()) {
            me.afterLoadSetValue = valueInit;
        }
        if (inputEl && me.emptyText && !Ext.isEmpty(values)) {
            inputEl.removeCls(me.emptyCls);
        }
        if (tree == false) return false;
        var node = tree.getRootNode();
        if (node == null) return false;
        me.recursiveRecords = [];
        me.recursivePush(node, false);
        me.records = [];
        Ext.each(me.recursiveRecords, function (record) {
            var id = record.get(me.valueField),
                index = values.indexOf('' + id);
            if (me.multiselect == true && id)////原来是id>0,只能判断纯数字
                record.set('checked', false);
            if (index != -1) {
                valueFin.push(me.getDisplayName(record));
                if (me.multiselect == true && id) {//原来是id>0，,只能判断纯数字
                    record.set('checked', true);
                    me.addRecord(record);
                }
            }
        });
        //当需要的值是object的集合时
        if (!Ext.isEmpty(me.isObj) && me.isObj == true) {
            me.value = [];
            Ext.Array.each(me.records, function (record) {
                me.value.push(record.raw);
            })
        } else {
            me.value = valueInit;
        }
        me.setRawValue(valueFin.join(', '));
        me.checkChange();
        me.applyEmptyText();
        return me;
    },
    initComponent: function () {
        var me = this;
        //判断事件是否发生在该组件内
        me.isEventWithinPickerLoadMask = function (e) {
            if (e.target.tagName == 'LI') {
                return true
            } else {
                return false
            }
        };
        me.callParent();
        me.tree.addDocked({
            dock: 'top',
            xtype: 'toolbar',
            hidden: me.hideTopBar,
            layout: {
                xtype: 'hbox',
                align: 'stretch'
            },
            items: [
                {
                    xtype: 'combo',
                    flex: 1,
                    value: '{name:"id",type:"int"}',
                    itemId: 'requestParamName',
                    editable: false,
                    hidden: me.isHiddenRequestParamName,
                    store: {
                        xtype:'store',
                        fields: [
                            {
                                name: 'name',
                                type: 'string'
                            },
                            {
                                name: 'value',
                                type: 'string'
                            }
                        ],
                        data: me.requestParamName
                    },
                    displayField: 'name',
                    valueField: 'value',
                },
                Ext.Object.merge({
                    xtype: 'trigger',
                    flex: 1,
                    fieldLabel: me.isHiddenRequestParamName ? null : ' ',
                    labelWidth: 5,
                    trigger1Cls: 'x-form-clear-trigger',
                    trigger2Cls: 'x-form-search-trigger',
                    hidden: me.isHiddenSearcher,
                    itemId: 'requestParamValue',
                    onTrigger2Click: me.doSearch || function (view) {//doSearCh自定义的按钮操作
                        var treePanel = this.ownerCt.ownerCt;
                        if (this.isValid() == false) {
                            return;
                        }
                        var requestParamValue = this.getValue();
                        me.searchNode();
                        if (Ext.isEmpty(me.requestUrl)) {//使用遍历方法查找出该节点
                            me.findLocalTreeNodeById(treePanel, requestParamValue);

                        } else {//配置了查询地址的使用远程查询出节点路径
                            if (!Ext.isEmpty(requestParamValue)) {
                                var requestParamName = Ext.JSON.decode(this.ownerCt.getComponent('requestParamName').getValue());
                                var url = me.requestUrl.replace('{' + requestParamName.name + '}', requestParamValue);
                                /*
                                 var url=me.requestUrl.url+'?'+requestParamName+'='+requestParamValue;
                                 */
                                Ext.Ajax.request({
                                    url: url,
                                    method: 'GET',
                                    headers: {
                                        Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                                    },
                                    success: function (response) {
                                        var responseMessage = Ext.JSON.decode(response.responseText);
                                        if (responseMessage.success) {

                                            treePanel.selectPath('/root' + responseMessage.data);
                                        } else {
                                            Ext.Msg.alert(i18n.getKey('prompt'), '无符合的记录')
                                        }
                                    },
                                    failure: function (response) {
                                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                                    }
                                });
                            }
                        }

                    },
                    onTrigger1Click: me.doReset || function (view) {
                        this.setValue(null);
                    },
                    listeners: {//可能被重复的配置覆盖
                        afterrender: function (view) {
                            this.keyNav = Ext.create('Ext.util.KeyNav', this.el, {
                                enter: function () {
                                    view.onTrigger2Click();
                                }, scope: this
                            });
                        }
                    }
                }, me.requestParamTriggerConfig)
            ]
        });
    }

})
