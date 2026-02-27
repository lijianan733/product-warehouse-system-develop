/**
 * Created by nan on 2021/9/3
 */
Ext.define('Ext.ux.DataView.ComponentView', {
    extend: 'Ext.view.BoundList',
    alias: 'widget.componentview',
    store: null,
    /*columns: null,//一行多少条数据*/
    ids: null,
    deferInitialRefresh: false,
    renderer: null,
    tableAlign: 'center',//内容的浮动方式
    border: false,
    trackOver: true,
    actionBarCfg: null,//编辑和删除的区域配置
    editHandler: null,
    deleteHandler: null,
    /*    mixins: {
            draggable: 'Ext.ux.view.Draggable'
        },*/
    tpl: '{%values.view.buildTable(values, out, xindex)%}',
    collectData: function (records, startIndex) {
        var me = this;
        return {
            view: this,
            records: records,
            columns: me.columns,
            viewStartIndex: startIndex,
        };
    },
    onItemSelect: function (record) {
        var node = this.getNode(record);
        if (node) {
            Ext.fly(node).addCls(this.selectedItemCls);
            var checkboxs = node.getElementsByTagName("input");
            if (checkboxs.length > 0) {
                var checkbox = checkboxs[0];
                checkbox.checked = true;
            }
        }
    },
    buildTable: function (values, out, xindex) {
        var me = this;
        var result = me.tableTpl.applyOut(values, out, xindex);
        return result;
    },
    buildCell: function (values, out, xindex) {
        var me = this;
        me.cellTpl.applyOut(values, out, xindex);
    },
    buildComponent: function (record, out, xindex) {
        var me = this;
        var componentId = JSGetUUID();
        me.componentTpl.applyOut({
            componentId: 'placeHolder_' + componentId
        }, out);
        me.ids.push(componentId);
        try {
            var component = me.renderer(record, me, xindex);

        } catch (e) {
            console.log(e);
            component = {
                xtype: 'textarea',
                value: e.toString()
            }
        }
        Ext.widget(component.xtype, Ext.Object.merge({
            id: componentId
        }, component));
        Ext.widget(me.toolbarCfg.xtype, Ext.Object.merge(me.toolbarCfg, {
            record: record,
            id: componentId + '_toolbar',
            view: me
        }));
    },
    /*    onRender: function () {
            var me = this;
            me.callParent(arguments);
            var maskStore = me.store;
            me.loadMask = new Ext.LoadMask(me, {
                store: maskStore
            });
        },*/
    initComponent: function () {
        var me = this;
        me.ids = [];
        me.selModel = Ext.Object.merge({
            deselectOnContainerClick: false,
            allowDeselect: false,
            mode: me.multiSelect ? 'SIMPLE' : 'SINGLE'
        }, me.selModel);
        me.toolbarCfg = Ext.Object.merge({
            xtype: 'container',
            width: '100%',
            margin: '5 0 0 0',
            layout: {
                type: 'hbox',
                align: 'center',
                pack: 'center'
            },
            border: '1 0 0 0',
            style: {
                borderColor: 'silver',
                borderStyle: 'solid',
                borderWidth: '1px'
            },
            items: [
                {
                    xtype: 'component',
                    margin: '2 0 0 0',
                    renderTpl: Ext.create('Ext.XTemplate', '<input  style="{[this.view.multiSelect?  \'\': \'display:none\']}" type=checkbox>',
                        {//可以动态地通过修改multiSelect还控制是否显示复选框
                            // XTemplate 配置：
                            view: me
                        })
                },
                {
                    xtype: 'button',
                    tooltip: '编辑配置',
                    icon: path + 'ClientLibs/extjs/resources/themes/images/shared/fam/page_white_edit.png',
                    componentCls: 'btnOnlyIcon',
                    itemId: 'editBtn',
                    margin: '0 5 0 5',
                    style: {
                        background: 'rgba(0, 0, 0, 0.0)'
                    },
                    handler: me.editHandler || function (btn) {
                    }
                },
                {
                    xtype: 'button',
                    tooltip: '删除配置',
                    icon: path + 'ClientLibs/extjs/resources/themes/images/shared/fam/remove.png',
                    componentCls: 'btnOnlyIcon',
                    itemId: 'deleteBtn',
                    style: {
                        background: 'rgba(0, 0, 0, 0.0)'
                    },
                    handler: me.deleteHandler || function (btn) {

                    }
                }
            ]
        }, me.actionBarCfg);
        me.componentTpl = new Ext.XTemplate(
            '<td>',
            '<div style="display:inline-block;padding: 0px;border-style: unset;"class="x-boundlist-item  x-componentview">',
            '<div id={componentId}>',
            '</div>',
            '<div id="{componentId}_toolbar">',
            '</div>',
            '</div>',
            '</td>',
        );
        me.tableTpl = new Ext.XTemplate(
            '<div style="align-items: center;">',
            '<div  frame="void";  style="border-collapse:separate; border-spacing:10px 10px;" border="1" bordercolor="silver" align="' + me.tableAlign + '">',
            /*'<tbody>',*/
            '{%values.view.buildCell(values, out,xindex);%}',
            /*  '</tbody>',*/
            '</div>',
            '</div>'
        );
        me.cellTpl = new Ext.XTemplate(
            /*  '<tr>',*/
            '{%var view=values.view;%}',
            '<tpl for="records">',
            '{[console.log(values)]}',
            '{%view.buildComponent(values, out,xindex);%}',
            /*  '<tpl if="xindex %this.columns=== 0">',
              '</tr>',
              '<tr>',
              '</tpl>',*/
            '</tpl>',
            /*  '</tr>',*/
            {
                columns: me.columns
            }
        );
        me.callParent(arguments);
        me.on('refresh', function () {
            var me = this;
            var ids = me.ids;
            for (var i = 0; i < ids.length; i++) {
                var placeholderEl = Ext.get('placeHolder_' + ids[i]);
                var toolbarDiv = Ext.get('placeHolder_' + ids[i] + '_toolbar');
                var cmp = Ext.getCmp(ids[i]);
                var toolbar = Ext.getCmp(ids[i] + '_toolbar');
                if (placeholderEl && cmp) {
                    cmp.render(placeholderEl);
                    toolbar.render(toolbarDiv);
                }
            }
        });
        me.on('itemclick', function (view, record, item, index, e, eOpts) {
            var isSelected = view.isSelected(item);
            var checkboxs = item.getElementsByTagName("input");
            if (checkboxs != null) {
                var checkbox = checkboxs[0];
                if (!isSelected) {
                    checkbox.checked = true;
                } else {
                    checkbox.checked = false;
                }
            }
        });
        /*     this.mixins.draggable.init(this, {
                 ddConfig: {
                     ddGroup: 'someGroup'
                 }
             });*/
    }
})

