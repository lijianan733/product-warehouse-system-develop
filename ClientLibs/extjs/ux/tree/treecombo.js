/*
 Tree combo
 Use with 'Ext.data.TreeStore'


 If store root note has 'checked' property tree combo becomes multiselect combo (tree store must have records with 'checked' property)


 Has event 'itemclick' that can be used to capture click


 Options:
 selectChildren - if set true and if store isn't multiselect, clicking on an non-leaf node selects all it's children
 canSelectFolders - if set true and store isn't multiselect clicking on a folder selects that folder also as a value


 Use:


 single leaf node selector:
 selectChildren: false
 canSelectFolders: false
 - this will select only leaf nodes and will not allow selecting non-leaf nodes


 single node selector (can select leaf and non-leaf nodes)
 selectChildren: false
 canSelectFolders: true
 - this will select single value either leaf or non-leaf


 children selector:
 selectChildren: true
 canSelectFolders: true
 - clicking on a node will select it's children and node, clicking on a leaf node will select only that node


 This config:
 selectChildren: true
 canSelectFolders: false
 - is invalid, you cannot select children without node


 */
Ext.define('Ext.ux.TreeCombo', {
    extend: 'Ext.form.field.Picker',
    alias: 'widget.treecombo',
    tree: false,
    treePanelConfig: null,//对treepanel的配置
    constructor: function (config) {
        this.addEvents({
            "itemclick": true
        });
        this.records = [];
        this.recursiveRecords = [];
        this.ids = [];
        this.listeners = config.listeners;
        this.callParent(arguments);
    },
    records: null,
    recursiveRecords: null,
    ids: null,
    selType: "treemodel",
    simpleSelect: false,
    selectChildren: false,
    canSelectFolders: true,
    dataIndex: 'name',
    treeWidth: 300,
    matchFieldWidth: false,
    treeHeight: 400,
    useRawValue: false,
    masN: 0,
    editable: true,
    showParentName: false,
    defaultColumnConfig: null,
    recursivePush: function (node, setIds) {
        var me = this;


        me.addRecRecord(node);
        if (setIds) me.addIds(node);

        node.eachChild(function (nodesingle) {
            if (nodesingle.hasChildNodes() == true) {
                me.recursivePush(nodesingle, setIds);
            } else {
                me.addRecRecord(nodesingle);
                if (setIds) me.addIds(nodesingle);
            }
        });
    },
    recursiveUnPush: function (node) {
        var me = this;
        me.removeIds(node);

        node.eachChild(function (nodesingle) {
            if (nodesingle.hasChildNodes() == true) {
                me.recursiveUnPush(nodesingle);
            } else me.removeIds(nodesingle);
        });
    },
    addRecRecord: function (record) {
        var me = this;


        for (var i = 0, j = me.recursiveRecords.length; i < j; i++) {
            var item = me.recursiveRecords[i];
            if (item) {
                if (item.getId() == record.getId()) return;
            }
        }
        if (record.getId() <= 0) return;

        me.recursiveRecords.push(record);
    },
    afterLoadSetValue: false,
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

            if (me.multiselect == true && id) record.set('checked', false);

            if (index != -1) {
                valueFin.push(me.getDisplayName(record));
                if (me.multiselect == true && id) {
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
    getDisplayValue: function () {
        return this.getRawValue();
    },
    //	循环获得完整node名称 包括所有parentNode
    getDisplayName: function (node) {

        var me = this;
        if (!node) return '';
        if (me.showParentName)
            return me.getDisplayName(node.parentNode) + node.get(me.displayField);
        else return node.get(me.displayField);

    },
    getValue: function () {
        if (this.useRawValue) {
            return this.getRawValue();
        } else {
            return this.value;
        }
    },
    getSubmitValue: function () {
        return this.value;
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
            me.addIds(node);
            me.checkParentNodes(node.parentNode);
        } else {
            me.removeIds(node);
            me.checkParentNodes(node.parentNode);
        }
    },
    initComponent: function () {
        var me = this;
        var listeners = {};
        if (me.extraListeners) {
            Ext.Object.merge(listeners, me.extraListeners);
        }
        var columns = [Ext.apply({
            xtype: 'treecolumn',
            text: 'name',
            flex: 3,
            sortable: true,
            dataIndex: me.dataIndex
        }, me.defaultColumnConfig)];
        if (me.extraColumn) {
            columns = Ext.Array.merge(columns, me.extraColumn)
        }
        me.tree = Ext.create('Ext.tree.Panel', Ext.Object.merge({
            alias: 'widget.assetstree',
            hidden: true,
            resizable: true,
            resizeHandles: 'e',
            minHeight: 300,
            loadMask: true,
            itemId: 'tree_' + me.itemId,
            rootVisible: (typeof me.rootVisible != 'undefined') ? me.rootVisible : false,
            floating: true,
            viewConfig: {
                stripeRows: true,
                loadMask: true,
                enableTextSelection: true
            },
            clearFilter: function () {
            },
            filterByArray: function (text, by) {

                this.clearFilter();

                var view = this.getView(),
                    me = this,
                    nodesAndParents = [];

                // Find the nodes which match the search term, expand them.
                // Then add them and their parents to nodesAndParents.
                this.getRootNode().cascadeBy(function (tree, view) {
                    var currNode = this;
                    Ext.Array.each(text, function (item) {
                        if (currNode && currNode.data[by] && currNode.data[by].toString().toLowerCase() == item.id.toLowerCase()) {
                            me.expandPath(currNode.getPath());
                            while (currNode.parentNode) {
                                nodesAndParents.push(currNode.id);
                                currNode = currNode.parentNode;
                            }
                        }
                    });

                }, null, [me, view]);

                // Hide all of the nodes which aren't in nodesAndParents
                this.getRootNode().cascadeBy(function (tree, view) {
                    var uiNode = view.getNodeByRecord(this);

                    if (uiNode && !Ext.Array.contains(nodesAndParents, this.id)) {
                        Ext.get(uiNode).setDisplayed('none');
                    }
                }, null, [me, view]);
                //this.expandAll();
            },
            useArrows: true,
            width: me.treeWidth,
            autoScroll: true,
            ownerTreeCombo: me,
            selType: me.selType,
            simpleSelect: me.simpleSelect,
            height: me.treeHeight,
            store: me.store,
            columns: columns,
            listeners: listeners
        }, me.treePanelConfig));
        me.tree.on('load', function (store, currentNode, childrenNode) {
            //加载后设置值
            if (me.afterLoadSetValue != false) {
                me.setValue(me.afterLoadSetValue);
            }
            if (me.multiselect == true) {
                for (var i = 0; i < childrenNode.length; i++) {
                    if (Ext.isEmpty(childrenNode[i].get('checked'))) {
                        childrenNode[i].set('checked', false);
                    }
                }
            }
        });
        me.tree.on('itemclick', function (view, record, item, index, e, eOpts) {
            me.itemTreeClick(view, record, item, index, e, eOpts, me)
        });
        me.on('expand', function (field, eOpts) {
            me.syncSelection();
        });
        if (me.tree.getRootNode().get('checked') != null) me.multiselect = true;
        this.createPicker = function () {
            var me = this;
            me.tree.getRefOwner = function () {
                return me;
            };
            me.tree.beforeRender = function () {
                var me = this;
                console.log('beforeRender');
                if (me.up('menu')) {
                    me.addCls(Ext.baseCSSPrefix + 'menu');
                }
            };
            return me.tree;
        };
        this.callParent(arguments);
    },
    addIds: function (record) {
        var me = this;

        if (me.ids.indexOf('' + record.getId()) == -1) me.ids.push('' + record.get(me.valueField));
    },
    removeIds: function (record) {
        var me = this,
            index = me.ids.indexOf('' + record.getId());

        if (index != -1) {
            me.ids.splice(index, 1);
        }
    },
    addRecord: function (record) {
        var me = this;


        for (var i = 0, j = me.records.length; i < j; i++) {
            var item = me.records[i];
            if (item) {
                if (item.getId() == record.getId()) return;
            }
        }
        me.records.push(record);
    },
    removeRecord: function (record) {
        var me = this;


        for (var i = 0, j = me.records.length; i < j; i++) {
            var item = me.records[i];
            if (item && item.getId() == record.getId()) delete (me.records[i]);
        }
    },
    itemTreeClick: function (view, record, item, index, e, eOpts, treeCombo) {
        var me = treeCombo,
            checked = !record.get('checked'); //it is still not checked if will be checked in this event

        if (me.multiselect == true && record.get(me.valueField) > 0) record.set('checked', checked); //check record

        var node = me.tree.getRootNode().findChild(me.valueField, record.get(me.valueField), true);
        if (node == null) {
            if (me.tree.getRootNode().get(me.valueField) == record.get(me.valueField)) node = me.tree.getRootNode();
            else return false;
        }

        if (me.multiselect == false) me.ids = [];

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
                    if (me.canSelectFolders == true) me.addIds(record);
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
                    if (me.canSelectFolders == true) me.recursiveUnPush(node);
                    else me.removeIds(record);
                } else me.recursiveUnPush(node);
            }
        }

        //this will check every parent node that has his all children selected
        if (me.canSelectFolders == true && me.multiselect == true) me.checkParentNodes(node.parentNode);

        me.setRecordsValue(view, record, item, index, e, eOpts, treeCombo);
    },
    fixIds: function () {
        var me = this;

        for (var i = 0, j = me.ids.length; i < j; i++) {
            if (me.ids[i] == 'NaN') me.ids.splice(i, 1);
        }
    },
    setRecordsValue: function (view, record, item, index, e, eOpts, treeCombo) {
        var me = treeCombo;

        me.fixIds();

        me.setValue(me.ids.join(','));


        me.fireEvent('itemclick', me, record, item, index, e, eOpts, me.records, me.ids);


        if (me.multiselect == false) me.onTriggerClick();
    },
    reset: function () {
        this.value = undefined;
        this.setRawValue('');
        var picker = this.picker;
        if (picker) {
            var checkArr = picker.getChecked();
            Ext.Array.each(checkArr, function (item) {
                item.set('checked', false);
            });
            var selectionModel = picker.getSelectionModel();
            if (selectionModel) {
                selectionModel.deselectAll();
            }
            picker.toFront();
        }
        this.fireEvent('change', this, this.getValue());
    },
    getStore: function () {
        var me = this;
        return me.tree.getStore();
    },
    syncSelection: function () {
        var me = this,
            treePanel = me.picker;
        if (treePanel) {
            var idsStr = me.getSubmitValue();
            var rootNode = treePanel.getRootNode();
            var records = [];
            if (idsStr) {
                var idArr = [];
                if (Ext.isString(idsStr)) {
                    idArr = idsStr.split(',');
                }
                for (var i = 0; i < idArr.length; i++) {
                    var record = rootNode.findChild(me.valueField, idArr[i], true);
                    if (rootNode.get(me.valueField) == idArr[i]) {
                        record = rootNode;
                    }
                    if (record) {
                        if (me.multiselect == true) {
                            record.set('checked', true);
                        }
                        records.push(record);
                    }
                }
                if (records.length < 1) {
                    return false;
                }
                treePanel.getSelectionModel().select(records, false, true);//不触发事件
            }
        }
    },
});
