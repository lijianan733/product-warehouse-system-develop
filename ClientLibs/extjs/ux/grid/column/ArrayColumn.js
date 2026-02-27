Ext.define('Ext.ux.grid.column.ArrayColumn', {

    extend: 'Ext.grid.column.Column',
    alias: 'widget.arraycolumn',

    renderer: false,

    deleteren: false,

    delimiter: ',',

    valueField: false,
    lineNumber: 3,

    initComponent: function () {
        var me = this,
            renderer,
            listeners;


        if (me.header != null) {
            me.text = me.header;
            me.header = null;
        }

        if (!me.triStateSort) {
            me.possibleSortStates.length = 2;
        }
        if (me.columns != null) {
            me.isGroupHeader = true;
            if (me.dataIndex) {
                Ext.Error.raise('Ext.grid.column.Column: Group header may not accept a dataIndex');
            }
            if ((me.width && me.width !== Ext.grid.header.Container.prototype.defaultWidth) || me.flex) {
                Ext.Error.raise('Ext.grid.column.Column: Group header does not support setting explicit widths or flexs. The group header width is calculated by the sum of its children.');
            }
            me.items = me.columns;
            me.columns = me.flex = me.width = null;
            me.cls = (me.cls || '') + ' ' + me.groupHeaderCls;

            me.sortable = me.resizable = false;
            me.align = 'center';
        } else {
            if (me.flex) {
                me.minWidth = me.minWidth || Ext.grid.plugin.HeaderResizer.prototype.minColWidth;
            }
        }
        me.addCls(Ext.baseCSSPrefix + 'column-header-align-' + me.align);


        me.deleteren = me.renderer;

        function uxrender(v, metadata, record) {
            if (Ext.isEmpty(v) || Ext.Object.isEmpty(v)) {
                return null;
            }
            if (v.length > 0 && Object.prototype.toString.call(v) === '[object Array]') {
                var returnvalue = [];
                for (var i = 0; i < v.length; i++) {
                    var value1 = null;
                    if ((typeof v[i] == 'object') && v[i].constructor == Object) {
                        if (me.valueField) {
                            value1 = v[i][me.valueField];
                        } else if (me.deleteren) {
                            value1 = me.deleteren(v[i], record);
                        } else {
                            if (v[i].id != null) value1 = v[i].id;
                            else {
                                Ext.Msg.alert('message', "Didn't define the display field");
                            }
                        }
                    } else {
                        value1 = v[i];
                    }

                    if (i / me.lineNumber > 0 && i % me.lineNumber == 0) {
                        value1 = "<br>" + value1;
                    }
                    returnvalue.push(value1);

                }
                var finalValue = returnvalue.join(me.delimiter);
                metadata.tdAttr = 'data-qtip="' + returnvalue.toString().replace(/\"/g, '&quot;') + '"';
                return finalValue;
            } else {
                var value2 = null;
                if ((typeof v == 'object') && v.constructor == Object) {
                    if (me.valueField) {
                        value2 = v[me.valueField];
                    } else if (me.deleteren) {
                        value2 = me.deleteren(v);
                    } else {
                        if (v.id != null) value2 = v.id;
                        else {
                            Ext.Msg.alert('message', "Didn't define the display field");
                        }
                    }
                } else {
                    value2 = v;
                }
                metadata.tdAttr = 'data-qtip="' + value2 + '"';
                return value2;
            }
        };
        me.renderer = uxrender;

        renderer = me.renderer;
        if (renderer) {
            if (typeof renderer == 'string') {
                me.renderer = Ext.util.Format[renderer];
            }
            me.hasCustomRenderer = true;
        } else if (me.defaultRenderer) {
            me.scope = me;
            me.renderer = me.defaultRenderer;
        }
        me.callParent(arguments);

        listeners = {
            element: me.clickTargetName,
            click: me.onTitleElClick,
            contextmenu: me.onTitleElContextMenu,
            mouseenter: me.onTitleMouseOver,
            mouseleave: me.onTitleMouseOut,
            scope: me
        };
        if (me.resizable) {
            listeners.dblclick = me.onTitleElDblClick;
        }
        me.on(listeners);
    }
});
