/**
 * @Description:
 * @author nan
 * @date 2023/9/5
 */
Ext.define('Ext.ux.view.MultiBoundList', {
    extend: 'Ext.view.BoundList',
    alias: 'widget.multi_bound_list',
    autoScroll: true,
    componentLayout: 'uxmultiboundlist',//指定该组件的布局渲染方式
    renderTpl: [
        '<div id="{id}-listEl" class="{baseCls}-list-ct ', Ext.dom.Element.unselectableCls, '" style="overflow:auto"></div>',
        '{%',
        'var me=values.$comp, pagingToolbar=me.pagingToolbar, bottomToolbar=me.bottomToolbar;',
        'if (bottomToolbar) {',
        'bottomToolbar.ownerLayout = me.componentLayout;',
        'Ext.DomHelper.generateMarkup(bottomToolbar.getRenderTree(), out);',
        '}',
        'if (pagingToolbar) {',
        'pagingToolbar.ownerLayout = me.componentLayout;',
        'Ext.DomHelper.generateMarkup(pagingToolbar.getRenderTree(), out);',
        '}',
        '%}',
        {
            disableFormats: true
        }
    ],
    getRefItems: function () {
        var arr = [];
        if (this.bottomToolbar) {
            arr.push(this.bottomToolbar);
        }
        if (this.pagingToolbar) {
            arr.push(this.pagingToolbar);
        }
        return arr;
    },
    finishRenderChildren: function () {
        var toolbar = this.pagingToolbar;
        var bottomToolbar = this.bottomToolbar;
        if (toolbar) {
            toolbar.finishRender();
        }
        if (bottomToolbar) {
            bottomToolbar.finishRender();
        }
    },
    initComponent: function () {
        var me = this;

        me.bottomToolbar = me.createBottomToolbar();

        me.callParent(arguments);
    },
    onDestroy: function () {
        Ext.destroyMembers(this, 'pagingToolbar', 'listEl');
        Ext.destroyMembers(this, 'bottomToolbar', 'listEl');
        this.callParent();
    },
    /**
     * 计算picker显示内容的高度
     * @param ownerContext
     * @param height
     */
    publishInnerHeight: function (ownerContext, height) {
        var toolbar = ownerContext.toolbarContext,
            toolbarHeight = 0;
        if (toolbar) {
            toolbarHeight = toolbar.getProp('height');
        }
        if (toolbarHeight === undefined) {
            this.done = false;
        } else {
            ownerContext.listContext.setHeight(height - ownerContext.getFrameInfo().height - toolbarHeight - 30);
        }
    },
    refresh: function () {
        var me = this,
            tpl = me.tpl,
            toolbar = me.pagingToolbar,
            bottomToolbar = me.bottomToolbar,
            rendered = me.rendered;

        // Allow access to the context for XTemplate scriptlets
        tpl.field = me.pickerField;
        tpl.store = me.store;
        me.callParent();
        tpl.field = tpl.store = null;
        if (rendered && bottomToolbar && bottomToolbar.rendered && !me.preserveScrollOnRefresh) {
            me.el.appendChild(bottomToolbar.el);
        }
        if (rendered && toolbar && toolbar.rendered && !me.preserveScrollOnRefresh) {
            me.el.appendChild(toolbar.el);
        }
        if (rendered && Ext.isIE6 && Ext.isStrict) {
            me.listEl.repaint();
        }
        me.bottomToolbar.setVisible(me.pickerField.multiSelect);

    },
    createBottomToolbar: function () {
        var me = this;
        var bottomBarId = 'bottom_' + JSGetUUID();
        me.bottomBarId = bottomBarId;
        return Ext.widget('container', {
            id: bottomBarId,
            border: 1,
            height: 30,
            width: '100%',
            ownerCt: me,
            hidden: !me.multiSelect,
            ownerLayout: me.getComponentLayout(),
            defaults: {
                ui: 'default-toolbar-small',
            },
            items: [
                {
                    xtype: 'button',
                    iconCls: 'icon_not_all_selected',
                    tooltip: '全选',
                    componentCls: "btnOnlyIcon",
                    margin: '2 5 2 6',
                    itemId: 'all',
                    handler: function (btn) {
                        const container = btn.ownerCt,
                            notAll = container.getComponent('notAll');

                        btn.setVisible(false);
                        notAll.setVisible(true);
                        me.getSelectionModel().selectAll();
                    }
                },
                {
                    xtype: 'button',
                    iconCls: 'icon_all_selected',
                    tooltip: '取消全选',
                    componentCls: "btnOnlyIcon",
                    margin: '2 5',
                    itemId: 'notAll',
                    hidden: true,
                    handler: function (btn) {
                        const container = btn.ownerCt,
                            allBtn = container.getComponent('all');

                        btn.setVisible(false);
                        allBtn.setVisible(true);
                        me.getSelectionModel().deselectAll();
                    }
                },
                {
                    xtype: 'button',
                    iconCls: 'icon_invert_selected',
                    tooltip: '反选',
                    componentCls: "btnOnlyIcon",
                    itemId: 'invertAll',
                    handler: function () {
                        const selModel = me.getSelectionModel(),
                            selected = selModel.getSelection(),
                            notSelected = [];

                        me.getStore().each(function (model) {
                            if (!Ext.Array.contains(selected, model)) {
                                notSelected.push(model);
                            }
                        });

                        selModel.deselect(selected);
                        selModel.select(notSelected);
                    }
                }
            ],
            listeners: {
                afterrender: function (comp) {
                    me.on('selectionchange', function (selModel, selection) {
                        var store = selModel.view.store;
                        if (store) {
                            var upperLength = store.getCount(),
                                selectLength = selection.length,
                                allBtn = comp.getComponent('all'),
                                notAllBtn = comp.getComponent('notAll');
                            // 获取到选中长度与最大长度
                            allBtn.setVisible(upperLength !== selectLength);
                            notAllBtn.setVisible(upperLength === selectLength);
                        }
                    })
                }

            }
        });


    },
})
