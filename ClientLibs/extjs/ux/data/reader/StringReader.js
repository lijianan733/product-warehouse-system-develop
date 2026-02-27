//当返回的数据为string数组时，使用的数据读取方式。
Ext.define('Ext.ux.data.reader.StringReader', {
    extend: 'Ext.data.reader.Json',
    alias: 'reader.stringreader',
    extractData: function(root) {
        var recordName = this.record,
            data = [],
            length, i;
        var fieldName = this.model.getFields()[0].name;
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
            Ext.Array.each(root,function(item){
                var object = {};
                object[fieldName] = item;
                data.push(object);
                //data.push(item.split('.'))
            });
            //data = root;
        }
        return this.callParent([data]);
    }
});