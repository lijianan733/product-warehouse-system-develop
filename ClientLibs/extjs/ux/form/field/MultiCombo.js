/**
 * Created by nan on 2019/11/1.
 */
Ext.define('Ext.ux.form.field.MultiCombo', {
    extend: 'Ext.form.ComboBox',
    alias: 'widget.multicombobox',
    delimiter: ',',//旧的不知道为啥每个数据后接有个空格符
    multiSelect: true,
    reset: function () {
        //这个重置功能，在对应有默认值，即初始化前配置了Value的情况下，会有冲突，
        var me = this;
        me.beforeReset();
        me.setValue();
        me.clearInvalid();
        delete me.wasValid;
        var picker = this.getPicker();
        if (picker && picker.el) {//取消选择
            var checkBoxs = picker.el.dom.getElementsByTagName("input");
            for (var i = 0; i < checkBoxs.length; i++) {
                checkBoxs[i].checked = false;
            }
        }
    },
    createPicker: function () {
        var me = this,
            picker,
            pickerCfg = Ext.apply({
                xtype: 'multi_bound_list',//指定boundlist
                pickerField: me,
                selModel: {
                    mode: me.multiSelect ? 'SIMPLE' : 'SINGLE'
                },
                floating: true,
                hidden: true,
                store: me.store,
                displayField: me.displayField,
                focusOnToFront: false,
                pageSize: me.pageSize,
                tpl: me.tpl
            }, me.listConfig, me.defaultListConfig);

        picker = me.picker = Ext.widget(pickerCfg);
        if (me.pageSize) {
            picker.pagingToolbar.on('beforechange', me.onPageChange, me);
        }
        me.mon(picker, {
            itemclick: me.onItemClick,
            refresh: me.onListRefresh,
            scope: me
        });
        me.mon(picker.getSelectionModel(), {
            beforeselect: me.onBeforeSelect,
            beforedeselect: me.onBeforeDeselect,
            selectionchange: me.onListSelectionChange,
            scope: me
        });
        return picker;
    },
    initComponent: function () {
        var me = this;
        //titleField model里面的titleField会控制
        me.listConfig = {
            itemTpl: Ext.create('Ext.XTemplate', '<input  style="{[this.combo.multiSelect?  \'\': \'display:none\']}"   type=checkbox>' +
                '<div style="display: inline;width:100%" title="{' + me.titleField + '}" ext:qtitle="tip" ext:qtip="tip" >' +
                '{' + me.displayField + '}</div>', {//可以动态地通过修改multiSelect还控制是否显示复选框
                // XTemplate 配置：
                combo: me,
            }),
            onItemSelect: function (record) {
                var node = this.getNode(record);
                if (node) {
                    Ext.fly(node).addCls(this.selectedItemCls);
                    var checkboxs = node.getElementsByTagName("input");
                    if (checkboxs != null)
                        var checkbox = checkboxs[0];
                    checkbox.checked = true;
                }
            },
            listeners: {
                select: function (DataViewModel, record, event) {
                    var dom = arguments[0].view.getNodeByRecord(record);
                    var checkbox = dom.getElementsByTagName("input")[0];
                    if (checkbox) {
                        checkbox.checked = true;
                    }
                },
                deselect: function (DataViewModel, record, event) {
                    var dom = arguments[0].view.getNodeByRecord(record);
                    var checkbox = dom.getElementsByTagName("input")[0];
                    if (checkbox) {
                        checkbox.checked = false;
                    }
                }
            }
        }
        me.callParent();
    }
})


