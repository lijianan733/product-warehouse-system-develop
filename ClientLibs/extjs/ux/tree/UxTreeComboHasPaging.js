/**
 * Created by nan on 2018/7/4.
 * 扩展uxtreeCombo,添加分页，查找，查看选择功能
 * 必须有适应对应的拓展uxTreeStore
 * 设置初始值必须调用setInitialValue()
 * 需要一个对应的加载tree的url,即配置store的，该url在proxy中配置
 * 一个用于根据id查询对应信息的url=>infoUrl
 * 一个用于根据id查询出该id的数据在tree中的路径=> pathUrl
 * tree相关监听写=>extraListeners
 * 直接调用setValue(),设置一个空值是没法改变该组件的数据的，调用reset()重置
 *
 *  添加了filterCfg,自己根据内容进行布局，和调整大小
 filterCfg: {
 minHeight: 125,
 layout: {
 type: 'column',
 columns: 2
 },
 defaults: {
 labelAlign: 'right',
 layout: 'anchor',
 style: 'margin-right:20px; margin-top : 5px;',
 labelWidth: 50
 },
 items: [
 {
 id: 'idSearchField',
 name: '_id',
 xtype: 'numberfield',
 hideTrigger: true,
 fieldLabel: i18n.getKey('id'),
 itemId: 'id'
 }

 ]
 }
 */
Ext.define('Ext.ux.tree.UxTreeComboHasPaging', {
    extend: 'Ext.ux.tree.UxTreeCombo',
    alias: 'widget.uxtreecombohaspaging',
    questUrl: null,
    requestParam: [
        {
            name: '按id查找',
            value: '{name:"id",type:"int"}'
        }
    ],
    width: 450,
    haveReset: true,//默认配置取消选择
    treeWidth: 450,//默认treePaneL的宽度
    isHiddenCheckSelected: false,//配置是否隐藏查看选中记录的按钮
    selectedRecordsWindowWidth: 400,//选择了的记录显示窗口的大小
    showWindow: null,//显示选择记录的窗口
    selectedRecords: null,//选择的记录集合
    displayStr: null,//展示的数据
    recordPath: null,//对应的路径集合
    infoUrl: null,//用于查找信息的url
    pathUrl: null,//用于查找在树中路径的url
    showSelectColumns: null,//自定义展示选择的数据窗口中的grid需要的列配置
    requestParamTriggerConfig: null,//查询搜索框的自定义配置
    filterCfg: null,
    /**
     * 重写比较数据是否发生改变的方法，当使用useRawValue配置时，获取的数据可以是对象类型。
     * 处理当获取数据的对象的object时的对比数据是否相同的处理
     * @param newVal
     * @param oldVal
     * @returns {*|Boolean}
     */
    isEqual: function (newVal, oldVal) {
        if (Ext.isObject(newVal) && Ext.isObject(oldVal)) {
            return JSObjectValueEqual(newVal, oldVal);
        } else {
            return this.isEqualAsString(newVal, oldVal);
        }
    },
    getValue: function () {
        var me = this;
        this.value = [];
        if (this.useRawValue) {
            for (var i = 0; i < this.selectedRecords.length; i++) {
                this.value.push(this.selectedRecords[i].raw);
            }
            if (me.multiselect) {
                return this.value;
            } else {
                return this.value[0];
            }
        } else {
            this.value = this.ids;
            if (me.multiselect) {
                return this.value;
            } else {
                return this.value.toString();
            }
        }
    },
    getSubmitValue: function () {
        var me = this;
        if (this.value) {
            if (me.multiselect) {
                return this.value;
            } else {
                return this.value[0];
            }
        }
    },
    //重写查询按钮的执行操作
    doSearch: function () {
        if (this.isValid() == false) {
            return;
        }
        var treePanel = this.ownerCt.ownerCt;
        var requestParamValue = this.getValue();
        var store = treePanel.store;
        if (!Ext.isEmpty(requestParamValue)) {
            var oldUrl = store.proxy.url;
            store.proxy.url = store.proxy.url.replace(/[{][a-zA-z]+[}]/, requestParamValue);
            store.load({
                params: {
                    filter: '[{"name":"isQueryChildren","value":false,"type":"boolean"}]',
                    page: 1//加载时必须为第一页
                }
            });
            store.proxy.url = oldUrl;
        }
    },
    //重写picker中重置按钮的执行操作
    doReset: function () {
        var treePanel = this.ownerCt.ownerCt;
        this.setValue(null);
        var store = treePanel.store;
        treePanel.store.load();
    },
    addIds: function (record) {
        var me = this;
        if (me.ids.indexOf('' + record.getId()) == -1) {
            me.ids.push('' + record.get(me.valueField));
            me.selectedRecords.push(record);
            me.recordPath[record.getId()] = record.getPath();
        }
    },
    removeIds: function (record) {
        var me = this,
            index = me.ids.indexOf('' + record.getId()), recordIndex;
        for (var i = 0; i < me.selectedRecords.length; i++) {
            if (me.selectedRecords[i].getId() == record.getId()) {
                recordIndex = i;
                break;
            }
        }
        delete me.recordPath[record.getId()];
        if (index != -1) {
            me.ids.splice(index, 1);
        }
        if (recordIndex != -1) {
            me.selectedRecords.splice(recordIndex, 1);
        }
    },
    //重新处理单选和多选的逻辑
    itemTreeClick: function (view, record, item, index, e, eOpts, treeCombo) {
        var me = treeCombo,
            checked = !record.get('checked'); //it is still not checked if will be checked in this event
        if (record.get(me.valueField) > 0 && me.multiselect)
            record.set('checked', checked); //check record
        var node = me.tree.getRootNode().findChild(me.valueField, record.get(me.valueField), true);
        if (node == null) {
            if (me.tree.getRootNode().get(me.valueField) == record.get(me.valueField)) node = me.tree.getRootNode();
            else
                return false;
        }
        if (me.multiselect == false) {
            me.ids = [];
            me.recordPath = {};
            me.displayStr = [];
            if (me.selectedRecords.length > 0 && me.multiselect) {
                me.selectedRecords[0].set('checked', false);
            }
            me.selectedRecords = [];
        }
        //if it can't select folders and it is a folder check existing values and return false
        if (me.canSelectFolders == false && record.get('leaf') == false) {
            me.setRecordsValue(view, record, item, index, e, eOpts, treeCombo);
            return false;
        }
        //if record is leaf
        if (record.get('leaf') == true) {
            if (checked == true) {
                me.addIds(record);
            } else {
                me.removeIds(record);
            }
        } else //it's a directory
        {
            me.recursiveRecords = [];
            if (checked == true) {
                if (me.multiselect == false) {
                    if (me.canSelectFolders == true)
                        me.addIds(record);
                } else {
                    if (me.canSelectFolders == true) {
                        if (me.selectChildren == true) {
                            me.recursivePush(node, true);
                        } else {
                            me.addIds(record);
                        }
                    }
                }
            } else {
                if (me.multiselect == false) {
                    if (me.canSelectFolders == true)
                        me.recursiveUnPush(node);
                    else
                        me.removeIds(record);
                } else
                    me.recursiveUnPush(node);
            }
        }

        //this will check every parent node that has his all children selected
        if (me.canSelectFolders == true && me.multiselect == true) me.checkParentNodes(node.parentNode);

        me.setRecordsValue(view, record, item, index, e, eOpts, treeCombo);
    },

    /**
     * 设置初始值的方法，不能用setValue进行初始值设置
     * @param valueInit 数组类型，id数组
     * @returns {*}
     */
    setInitialValue: function (valueInit) {
        var me = this;
        me.ids = valueInit;
        if (typeof valueInit == 'undefined') return;
        if (me.rendered) {
            var idArray = [];
            if (Object.prototype.toString.call(valueInit) === '[object Array]') {
                for (var i = 0; i < valueInit.length; i++) {
                    if (Object.prototype.toString.call(valueInit[i]) === '[object Object]') {
                        idArray[i] = valueInit[i][me.valueField];
                    } else {
                        idArray[i] = valueInit[i];
                    }
                }
            } else if (Object.prototype.toString.call(valueInit) === '[object Object]') {
                idArray = valueInit[me.valueField].split(',');

            } else {
                idArray = valueInit.split(',');
            }

            var tree = this.tree,
                values = [],
                valueFin = [];
            var jsonReader = new Ext.data.reader.Json({
                root: 'data'
            });
            me.ids = [];
            me.selectedRecords = [];
            me.recordPath = {};
            me.displayStr = [];
            jsonReader.setModel(me.store.model.getName());
            //获取到初始设置值的信息
            var infoUrl = null;
            Ext.Array.each(valueInit, function (record) {
                var recordId = null;
                if (Ext.isObject(record)) {
                    if (me.ids.indexOf(record['_id'] || record['id']) != -1) {
                        return false;
                    }
                    recordId = (record['_id'] || record['id']);
                    me.ids.push(recordId + '');
                } else {
                    if (me.ids.indexOf(record) != -1) {
                        return false;
                    }
                    recordId = record;
                    me.ids.push(recordId + '');
                }
                var infoUrl = me.infoUrl.replace(/[{][a-zA-z]+[}]/, recordId);
                Ext.Ajax.request({
                    url: infoUrl,
                    method: 'GET',
                    async: false,
                    headers: {
                        Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                    },
                    success: function (response) {
                        var responseMessage = Ext.JSON.decode(response.responseText);
                        if (responseMessage.success) {
                            var record = jsonReader.read(responseMessage).records[0];
                            me.displayStr.push(record.get(me.displayField));
                            me.selectedRecords.push(record);
                        } else {
                            Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                        }
                    },
                    failure: function (response) {
                        var responseMessage = Ext.JSON.decode(response.responseText);
                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                    }
                });
            });
            //获取到初始设置值的路径
            var count = 0;
            var pathUrl = null;
            if (me.pathUrl) {
                Ext.Array.each(idArray, function (recordId) {
                    pathUrl = me.pathUrl.replace(/[{][a-zA-z]+[}]/, recordId);
                    Ext.Ajax.request({
                        url: pathUrl,
                        method: 'GET',
                        headers: {
                            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                        },
                        success: function (response) {
                            count++;
                            var responseMessage = Ext.JSON.decode(response.responseText);
                            me.recordPath[recordId] = '/root' + responseMessage.data;
                            if (count == idArray.length) {
                                me.tree.store.load();
                            }
                        },
                        failure: function (response) {
                            var responseMessage = Ext.JSON.decode(response.responseText);
                            Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                        }
                    });
                });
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
            me.setRawValue(me.displayStr.toString());
            me.checkChange();
            me.applyEmptyText();
            /*该段代码会使界面错位
             me.store.load();
             */
            return me;
        } else {
            me.on('afterrender', function () {
                me.setInitialValue(valueInit);
            }, this, {
                single: true
            })
        }
    },
    //清除记录信息
    reset: function () {
        var me = this;
        this.value = undefined;
        this.setRawValue('');
        this.ids = [];
        this.selectedRecords = [];
        this.recordPath = {};
        this.displayStr = [];
        var picker = this.picker;
        if (picker) {
            var checkArr = picker.getChecked();
            Ext.Array.each(checkArr, function (item) {
                if (me.multiselect) {
                    item.set('checked', false);
                }
            });
            var selectionModel = picker.getSelectionModel();
            if (selectionModel) {
                selectionModel.deselectAll();
            }
            if (picker.rendered == false) {
                //未进行渲染
            } else {
                //已经渲染完成
                picker.toFront();
            }
        }
        this.fireEvent('change', this, this.getValue());
    },
    //不需要递归查看父节点
    checkParentNodes: function (node) {
        return;
    },
    setValue: function (valueInit) {
        /*
         if (typeof valueInit == 'undefined') return;
         */
        var me = this,
            tree = this.tree,
            values,
            valueFin = [];
        if (Object.prototype.toString.call(valueInit) === '[object Array]') {
            values = valueInit;
        } else if (Object.prototype.toString.call(valueInit) === '[object Object]') {
            values = valueInit[me.valueField];
        } else {
            if (Ext.isString(valueInit)) {
                values = valueInit.split(',');
            } else {
                values = valueInit;
            }
        }
        var rootNode = me.tree.store.getRootNode();
        me.displayStr = [];
        for (var i = 0; i < me.selectedRecords.length; i++) {
            me.displayStr.push(me.selectedRecords[i].get(me.displayField));
        }
        inputEl = me.inputEl;
        if (inputEl && me.emptyText && !Ext.isEmpty(values)) {
            inputEl.removeCls(me.emptyCls);
        }
        if (tree == false) return false;
        var node = tree.getRootNode();
        if (node == null) return false;
        me.setRawValue(me.displayStr);
        me.checkChange();
        me.applyEmptyText();
        return me;
    },
    constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.selectedRecords = me.selectedRecords || [];
        me.displayStr = me.displayStr || [];
        me.recordPath = me.recordPath || {};
        me.showSelectColumns = me.showSelectColumns || [];
        me.callParent(arguments);
    },
    /**
     * 添加自定义的过滤栏
     */
    addFilter: function () {
        var me = this;
        me.tbar = me.tree.getDockedItems('toolbar[dock="top"]')[0];
        me.tree.removeDocked(me.tbar);
        var filter = Ext.Object.merge({
            xtype: 'uxfilter',
            header: false,
            border: false,
            dock: 'top',
            width: '100%',
            cfgProxy: {
                url: path + me.cfgUrl + 'filter/' + me.block
            },
            itemId: 'filter',
            region: 'north',
            collapsible: true,
            createHandler: null,//跳转到创建改配置的页面的处理方法
            addButton: function () {
                var filter = this;
                //加入search按钮和clear按钮
                if (filter.searchAction || filter.clearAction || !filter.isHiddenCheckSelected) {
                    var containerItems = [];
                    if (filter.searchAction) {
                        containerItems.push({
                            xtype: 'button',
                            style: 'margin-left:60px',
                            text: filter.filterText.read,
                            handler: filter.searchActionHandler,
                            itemId: 'searchButton',
                            iconCls: 'icon_query'
                        })
                    }
                    if (filter.clearAction) {
                        containerItems.push({
                            xtype: 'button',
                            text: filter.filterText.clear,
                            itemId: 'clearButton',
                            iconCls: 'icon_clear',
                            style: 'margin-left:15px',
                            handler: function (btn) {
                                var filter = btn.ownerCt.ownerCt;
                                filter.reset();
                            }
                        })
                    }
                    if (filter.isHiddenCheckSelected == false) {
                        containerItems.push({
                            xtype: 'button',
                            text: '查看已选',
                            itemId: 'checkSelected',
                            iconCls: 'icon_check',
                            style: 'margin-left:15px',
                            handler: function (btn) {
                                var filter = btn.ownerCt.ownerCt;
                                filter.showSelectedRecord(btn);
                            }
                        })
                    }
                    if (filter.createHandler) {
                        containerItems.push({
                            xtype: 'button',
                            text: 'create',
                            itemId: 'checkSelected',
                            iconCls: 'icon_create',
                            style: 'margin-left:15px',
                            handler: filter.createHandler
                        })
                    }
                    filter._items.push({
                        xtype: 'fieldcontainer',
                        width: 100 * containerItems.length + 60,
                        layout: 'hbox',
                        itemId: 'fieldContainer',
                        defaults: {
                            width: 90
                        },
                        items: containerItems
                    });

                }
            },
            searchActionHandler: function (btn) {
                var btn = this;
                var filterPanel = btn.ownerCt.ownerCt;
                var gridPanel = filterPanel.ownerCt;
                if (filterPanel.isValid()) {
                    gridPanel.getStore().loadPage(1);
                }
            },
            autoScroll: true,
            items: []
        }, me.filterCfg);
        filter = me.filter = me.tree.addDocked(filter)[0];
        if (me.filterCfg && me.filterCfg.items) {
            me.tree.getStore().on('beforeload', function (store) {

                var p = store.getProxy();
                p.filter = this.filter;
            }, {
                filter: me.filter
            })
        }

    },
    /**
     * 添加以前当个的id过滤栏
     */
    addIdFilter: function () {
        var me = this;
        me.tbar = me.tree.getDockedItems('toolbar[dock="top"]')[0];
        //添加发送请求的遮罩层
        me.tree.mask = new Ext.LoadMask(me.tree, {
            msg: "加载中..."
        });
        me.tree.getStore().on('beforeload', function () {
            me.tree.mask.show();
        });
        me.tree.on('beforeitemexpand', function () {
            if (me.tree.store.proxy.extraParams && me.tree.store.proxy.extraParams.filter) {//展开指定节点,不需要指定查询过了条件
                var filtersArray = Ext.JSON.decode(me.tree.store.proxy.extraParams.filter);
                for (var i = 0; i < filtersArray.length; i++) {
                    var item = filtersArray[i];
                    if (item.name == 'isQueryChildren') {
                        me.tree.store.proxy.IsQueryChildrenRawValue = item.value;
                        item.value = true;
                    }
                    me.tree.store.proxy.extraParams = {filter: Ext.JSON.encode(filtersArray)};
                }
            }
        });
        me.tree.on('afteritemexpand', function () {
            if (me.tree.store.proxy.IsQueryChildrenRawValue) {//如果有值
                if (me.tree.store.proxy.extraParams && me.tree.store.proxy.extraParams.filter) {//展开指定节点后
                    var filtersArray = Ext.JSON.decode(me.tree.store.proxy.extraParams.filter);
                    for (var i = 0; i < filtersArray.length; i++) {
                        var item = filtersArray[i];
                        if (item.name == 'isQueryChildren') {
                            item.value = me.tree.store.proxy.IsQueryChildrenRawValue;
                        }
                        me.tree.store.proxy.extraParams = {filter: Ext.JSON.encode(filtersArray)};

                    }
                }
            }
        });
        me.tree.getStore().on('load', function (store, records) {
            //选中当前分页中的数据,仅在加载root下一层的节点时，实行张开，根据records的当前路径
            var pickerIsRender = me.getPicker().rendered;
            if (pickerIsRender) {//判断picker渲染了没,当没渲染时在监听picker的渲染事件
                if (me.pathUrl) {//有使用pathUrl来获取路径,不同情况下设置初始的选中方式不同
                    for (var i in me.recordPath) {
                        me.tree.selectPath(me.recordPath[i], null, null, function (success, node) {
                            //每次进行刷新后，树中的节点皆为新创建的对象，故得更新selectrecords中的数据
                            if (success) {
                                var index = me.ids.indexOf(node.getId());
                                me.selectedRecords[index] = node;
                            }
                        });
                    }
                } else {
                    me.selectedRecords.forEach(function (item) {
                        for (var i = 0; i < records.childNodes.length; i++) {
                            if (item.getId() == records.childNodes[i].getId()) {
                                me.tree.getSelectionModel().select(records.childNodes[i]);
                                me.recordPath[item.getId()] = records.childNodes[i].getPath();
                                if (!Ext.isEmpty(records.childNodes[i].get('checked'))) {
                                    records.childNodes[i].set('checked', true);
                                }
                            }
                        }
                    })
                }
            } else {
                me.getPicker().on('afterrender', function () {
                    if (me.pathUrl) {//有使用pathUrl来获取路径
                        for (var i in me.recordPath) {
                            me.tree.selectPath(me.recordPath[i], null, null, function (success, node) {
                                //每次进行刷新后，树中的节点皆为新创建的对象，故得更新selectrecords中的数据
                                if (success) {
                                    var index = me.ids.indexOf(node.getId());
                                    me.selectedRecords[index] = node;
                                }
                            });
                        }
                    } else {
                        me.selectedRecords.forEach(function (item) {
                            for (var i = 0; i < records.childNodes.length; i++) {
                                if (item.getId() == records.childNodes[i].getId()) {
                                    me.tree.getSelectionModel().select(records.childNodes[i]);
                                    me.recordPath[item.getId()] = records.childNodes[i].getPath();
                                    if (!Ext.isEmpty(records.childNodes[i].get('checked'))) {
                                        records.childNodes[i].set('checked', true);
                                    }
                                }
                            }
                        })
                    }
                }, this, {
                    single: true
                })
            }

            //当加载的数据中有被选择的数据时，设置为选中
            for (var i = 0; i < records.childNodes.length; i++) {
                var record = records.childNodes[i];
                if (me.multiselect) {
                    record.set('checked', false);
                }
                if (me.recordPath[record.getId()]) {
                    if (me.multiselect) {
                        record.set('checked', true);
                    }
                }
            }
            //刷新视图
            //  me.tree.getView().refresh();
            me.tree.mask.hide();
        });
        var grid = Ext.widget('grid', {
            itemId: 'grid',
            viewConfig: {
                enableTextSelection: true
            },
            columns: Ext.Array.merge([
                {
                    xtype: 'actioncolumn',
                    width: 50,
                    items: [
                        {
                            iconCls: 'icon_remove icon_margin',
                            tooltip: 'Delete',
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                var store = view.getStore();
                                var recordId = record.get(me.valueField);
                                var name = record.get(me.displayField);
                                Ext.Msg.confirm('提示', '确定删除？', callback);

                                function callback(id) {
                                    if (id === 'yes') {
                                        store.removeAt(rowIndex);
                                        for (var i = 0; i < me.selectedRecords.length; i++) {
                                            var record = me.selectedRecords[i];
                                            if (record.getId() == recordId) {
                                                me.selectedRecords.splice(i, 1);
                                                break;
                                            }
                                        }
                                        delete me.recordPath[recordId];
                                        var displayStrIndex = me.displayStr.indexOf(name);
                                        me.displayStr.splice(displayStrIndex, 1);
                                        var idsIndex = me.ids.indexOf(recordId);
                                        me.ids.splice(idsIndex, 1);
                                        me.setRawValue(me.displayStr);
                                        me.applyEmptyText();
                                        me.store.load();
                                    }
                                }
                            }
                        }
                    ]
                }
            ], me.showSelectColumns),
            store: Ext.create('Ext.data.Store', {
                autoSync: true,
                model: me.tree.getStore().model.$className,
                proxy: {
                    type: 'memory'
                },
                data: []
            })
        });
        me.showWindow = Ext.create('Ext.window.Window', {
            title: '查看已选记录',
            layout: 'fit',
            height: 400,
            modal: true,
            autoScoll: true,
            width: me.selectedRecordsWindowWidth,
            listeners: {
                //改变关闭按钮的操作
                'beforeclose': function (view) {
                    view.hide();
                    return false;
                }
            }
        });
        me.showWindow.add(grid);
        me.tbar.add([
            {
                xtype: 'button',
                text: '查看已选',
                flex: 1,
                hidden: me.isHiddenCheckSelected,
                handler: function (view) {
                    var grid = me.showWindow.getComponent('grid')
                    grid.getStore().removeAll();
                    var selectedRecords = [];
                    for (var i = 0; i < me.selectedRecords.length; i++) {
                        selectedRecords.push(me.selectedRecords[i].raw);
                    }
                    grid.getStore().loadData(selectedRecords);
                    me.showWindow.show();
                }
            }
        ]);
    },
    initComponent: function () {
        var me = this;
        me.callParent();
        me.tree.addDocked({
            dock: 'bottom',
            store: me.store,
            xtype: 'pagingtoolbar'
        });
        if (me.filterCfg) {
            me.addFilter();
        } else {
            me.addIdFilter();
        }
    }
})
