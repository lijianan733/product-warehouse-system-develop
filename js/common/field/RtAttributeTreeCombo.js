/**
 * @Description: 显示rtType下面的rtAttribute树的组件
 * model必须有namePath字段，参照下面model
 * CGP.compose.pageconfigrttype.model.RtAttributeTreeModel
 * @author nan
 * @date 2024/7/25
 */
Ext.define('CGP.common.field.RtAttributeTreeCombo', {
    extend: 'Ext.ux.tree.UxTreeCombo',
    alias: 'widget.rtattribute_tree_combo',
    store: null,
    editable: false,
    displayField: 'namePath',
    valueField: 'namePath',
    rootVisible: false,
    multiselect: false,
    initComponent: function () {
        var me = this;
        me.treePanelConfig = {
            width: 450,
            columns: [
                {
                    xtype: 'treecolumn',
                    dataIndex: 'name',
                    flex: 1
                },
                {
                    text: '值类型',
                    dataIndex: 'valueType',
                    width: 100
                },
                {
                    text: '输入方式',
                    dataIndex: 'selectType',
                    width: 100,
                    renderer: function (value) {
                        if (value == 'NON') {
                            return '手动输入';
                        } else if (value == 'SINGLE') {
                            return '单选';
                        } else if (value == 'MULTI') {
                            return '多选';
                        }
                    }
                }
            ]
        };
        me.store.on('beforeload', function (sto, operation, e) {
            var type = operation.node.get('valueType');
            var rtTypeId;
            var customType = operation.node.get('customType');
            if (customType) {
                rtTypeId = customType['_id'];
            }
            if (type == 'CustomType') {
                sto.proxy.url = composingPath + 'api/rtTypes/' + rtTypeId + '/rtAttributeDefs';
            }
        });
        me.store.on('load', function (store, parent, children) {
            children.map(function (item) {
                if (parent.isRoot()) {
                    item.set('namePath', item.get('name'));
                } else {
                    var parentNamePath = parent.get('namePath');
                    item.set('namePath', parentNamePath + '.' + item.get('name'));
                }
            });
        });
        var root = me.store.getRootNode();
        root.cascadeBy(function (item) {
            var parent = item.parentNode;
            if (item.isRoot()) {

            } else if (parent.isRoot()) {
                item.set('namePath', item.get('name'));
            } else {
                var parentNamePath = parent.get('namePath');
                item.set('namePath', parentNamePath + '.' + item.get('name'));
            }
        });
        me.callParent();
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
        //当需要的值是object的集合时
        if (!Ext.isEmpty(me.isObj) && me.isObj == true) {
            me.value = [];
            Ext.Array.each(me.records, function (record) {
                me.value.push(record.raw);
            })
        } else {
            me.value = valueInit;
        }
        me.setRawValue(  me.value);
        me.checkChange();
        me.applyEmptyText();
        return me;
    },
});