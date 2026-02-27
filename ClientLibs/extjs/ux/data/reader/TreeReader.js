Ext.define('Ext.data.reader.TreeReader', {
    extend: 'Ext.data.reader.Json',
    alias: 'reader.treereader'
    , rootId: Ext.ux.util.emptyGuid
    , root: 'Data'
    , virtualMode: false
    , read: function (response) {
        this.rootId = response.request.options.operation.id || Ext.ux.util.emptyGuid;
        return this.callParent([response]);
    }
    , readRecords: function (data) {
        var me = this,
            success,
            recordCount,
            records,
            root,
            total,
            value,
            message;
        if (me.lastFieldGeneration !== me.model.prototype.fields.generation) {
            me.buildExtractors(true);
        }
        me.rawData = data;
        data = me.getData(data);
        success = true;
        recordCount = 0;
        records = [];
        if (me.successProperty) {
            value = me.getSuccess(data);
            if (value === false || value === 'false') {
                success = false;
            }
        }
        if (me.messageProperty) {
            message = me.getMessage(data);
        }
        if (me.readRecordsOnFailure || success) {
            root = Ext.isArray(data) ? data : me.getRoot(data);
            if (root) {
                total = root.length;
            }
            if (me.totalProperty) {
                value = parseInt(me.getTotal(data), 10);
                if (!isNaN(value)) {
                    total = value;
                }
            }
            if (root) {
                records = me.buildTree(root);
                recordCount = records.length;
            }
        }
        return new Ext.data.ResultSet({
            total: total || recordCount,
            count: recordCount,
            records: records,
            success: success,
            message: message
        });
    }
    , buildTree: function (root) {
        var me = this, recordName = this.record,
            data = [], node, length, i;
        function getChildren(records, id) {
            var c = [];
            Ext.Array.forEach(records, function (item, index, array) {
                if (item[me.model.prototype.parentIdProperty || 'parentId'] === id) {
                    item[me.root] = getChildren(records, item[me.model.prototype.childIdProperty || me.model.prototype.idProperty]);
                    c.push(item);
                    //item.expanded = true;
                }
            });
            if (!me.virtualMode || !Ext.isEmpty(c))
                return c;
        }
        if (recordName) {
            length = root.length;

            if (!length && Ext.isObject(root)) {
                length = 1;
                root = [root];
            }
            for (i = 0; i < length; i++) {
                data[i] = root[i][recordName];
            }
        } else {
            data = root;
        }
        for (i = 0; i < data.length; i++) {
            if (me.nodeDefault)
                Ext.applyIf(data[i], me.nodeDefault);
        }
        return me.extractData(getChildren(data, me.rootId) || data || []);
    }
});